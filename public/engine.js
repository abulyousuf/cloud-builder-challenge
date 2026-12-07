import {questions} from './questions.js';
export function newGame(){return {index:0,answers:[]};}
export function answerQuestion(state,choice){
 if(state.index>=questions.length || state.answers.length!==state.index || !Number.isInteger(choice) || choice<0 || choice>=questions[state.index].options.length) return state;
 return {...state,answers:[...state.answers,choice]};
}
export function advance(state){return state.index<questions.length && state.answers.length===state.index+1 ? {...state,index:state.index+1}:state;}
export function score(state){return state.answers.reduce((total,choice,i)=>total+Number(choice===questions[i].answer),0);}
export function categoryScore(state,category){const items=questions.map((q,i)=>({q,i})).filter(({q})=>q.category===category);return {correct:items.filter(({q,i})=>state.answers[i]===q.answer).length,total:items.length};}
