import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,categories} from '../public/questions.js';
import {newGame,answerQuestion,advance,score,categoryScore} from '../public/engine.js';
test('question bank contains ten valid questions',()=>{assert.equal(questions.length,10);for(const q of questions){assert.ok(categories[q.category]);assert.equal(q.options.length,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);assert.equal(new Set(q.options).size,4);assert.ok(q.explanation);}});
test('cannot advance unanswered or submit invalid answer',()=>{let s=newGame();assert.strictEqual(advance(s),s);for(const bad of [-1,4,1.2,'1',null])assert.strictEqual(answerQuestion(s,bad),s);});
test('answer is scored once and advance only once',()=>{let s=answerQuestion(newGame(),questions[0].answer);assert.equal(score(s),1);assert.strictEqual(answerQuestion(s,0),s);s=advance(s);assert.equal(s.index,1);assert.strictEqual(advance(s),s);});
test('perfect run yields ten and correct category scores',()=>{let s=newGame();for(const q of questions)s=advance(answerQuestion(s,q.answer));assert.equal(s.index,10);assert.equal(score(s),10);assert.deepEqual(categoryScore(s,'fundamentals'),{correct:4,total:4});assert.deepEqual(categoryScore(s,'security'),{correct:3,total:3});assert.deepEqual(categoryScore(s,'cost'),{correct:3,total:3});assert.strictEqual(advance(s),s);assert.strictEqual(answerQuestion(s,1),s);});
test('all wrong scores zero and reset has no answers',()=>{let s=newGame();for(const q of questions)s=advance(answerQuestion(s,(q.answer+1)%4));assert.equal(score(s),0);assert.deepEqual(newGame(),{index:0,answers:[]});});
