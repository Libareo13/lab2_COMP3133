const chai = require('chai');
const expect = chai.expect;
const calculator = require('../calculator');

describe('Calculator Tests', function() {
    
    it('add(5,2) should return 7', function() {
        expect(calculator.add(5, 2)).to.equal(7);
    });
    it('add(5,2) should NOT return 8', function() {
        expect(calculator.add(5, 2)).to.not.equal(8);
    });

    it('sub(5,2) should return 3', function() {
        expect(calculator.sub(5, 2)).to.equal(3);
    });
    it('sub(5,2) should NOT return 5', function() {
        expect(calculator.sub(5, 2)).to.not.equal(5);
    });

    it('mul(5,2) should return 10', function() {
        expect(calculator.mul(5, 2)).to.equal(10);
    });
    it('mul(5,2) should NOT return 12', function() {
        expect(calculator.mul(5, 2)).to.not.equal(12);
    });

    it('div(10,2) should return 5', function() {
        expect(calculator.div(10, 2)).to.equal(5);
    });
    it('div(10,2) should NOT return 2', function() {
        expect(calculator.div(10, 2)).to.not.equal(2);
    });
});