const request = require('supertest');

const app = require('./../index');

test('create receipe' , async()=>{

    const res = await request(app)
    .post('/receipes')
    .send({"name" : 'Soup', ingredients: ['water', 'soup powder'], instructions : 'Boil both water and soup powder', prepTime : 10 });


    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('Soup');
})