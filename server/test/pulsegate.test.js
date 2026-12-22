import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';
import { analyse, limitFor } from '../src/detector.js';

const pulse = Array.from({ length: 60 }, (_, i) => (i % 10 === 0 ? 900 : 40));
let db;
before(async () => { db = await MongoMemoryServer.create(); await mongoose.connect(db.getUri()); });
after(async () => { await mongoose.disconnect(); await db.stop(); });

test('periodic pulses are throttled', () => assert.equal(limitFor(analyse(pulse).score), 5));
test('steady load and a single flash crowd are allowed', () => {
  assert.equal(analyse(Array(60).fill(800)).score, 0);
  assert.equal(analyse(pulse.map((_, i) => (i > 20 && i < 30 ? 900 : 40))).score, 0);
});
test('override needs a reason and is recorded', async () => {
  const { body } = await request(app).post('/api/flows').send({ source: '10.0.0.7', samples: pulse }).expect(201);
  const url = `/api/flows/${body._id}/override`;
  await request(app).patch(url).send({ limitPercent: 100 }).expect(400);
  const res = await request(app).patch(url).send({ limitPercent: 100, reason: 'Backup job' }).expect(200);
  assert.equal(res.body.overrides[0].from, 5);
});
