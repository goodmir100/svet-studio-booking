import test from 'node:test';
import assert from 'node:assert/strict';
import {totalPrice,validateBooking} from '../src/data.js';
test('price includes hall, selected available gear and duration',()=>assert.equal(totalPrice('white',['g1','g5'],2),29000));
test('invalid form reports all required fields',()=>assert.deepEqual(Object.keys(validateBooking({hall:'',date:'',time:'',hours:'2',name:'',contact:'',consent:false})),['hall','date','time','name','contact','consent']));
test('valid booking',()=>assert.deepEqual(validateBooking({hall:'sand',date:'2099-01-01',time:'10:00',hours:'2',name:'Test',contact:'test@example.com',consent:true}),{}));
test('reject booking ending after closing',()=>assert.ok(validateBooking({hall:'sand',date:'2099-01-01',time:'21:00',hours:'2',name:'Test',contact:'test@example.com',consent:true}).time));
