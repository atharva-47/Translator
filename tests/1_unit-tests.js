const chai = require('chai');
const assert = chai.assert;

const Translator = require('../components/translator.js');
const translator = new Translator();

suite('Unit Tests', () => {
  // American to British
  test('Translate Mangoes are my favorite fruit. to British English', () => {
    const { translation } = translator.americanToBritish('Mangoes are my favorite fruit.');
    assert.include(translation, '<span class="highlight">favourite</span>');
  });

  test('Translate I ate yogurt for breakfast. to British English', () => {
    const { translation } = translator.americanToBritish('I ate yogurt for breakfast.');
    assert.include(translation, '<span class="highlight">yoghurt</span>');
  });

  test('Translate We had a party at my friend\'s condo. to British English', () => {
    const { translation } = translator.americanToBritish("We had a party at my friend's condo.");
    assert.include(translation, '<span class="highlight">flat</span>');
  });

  test('Translate Can you toss this in the trashcan for me? to British English', () => {
    const { translation } = translator.americanToBritish('Can you toss this in the trashcan for me?');
    assert.include(translation, '<span class="highlight">bin</span>');
  });

  test('Translate The parking lot was full. to British English', () => {
    const { translation } = translator.americanToBritish('The parking lot was full.');
    assert.include(translation, '<span class="highlight">car park</span>');
  });

  test('Translate Like a high tech Rube Goldberg machine. to British English', () => {
    const { translation } = translator.americanToBritish('Like a high tech Rube Goldberg machine.');
    assert.include(translation, '<span class="highlight">Heath Robinson device</span>');
  });

  test('Translate To play hooky means to skip class or work. to British English', () => {
    const { translation } = translator.americanToBritish('To play hooky means to skip class or work.');
    assert.include(translation, '<span class="highlight">bunk off</span>');
  });

  test('Translate No Mr. Bond, I expect you to die. to British English', () => {
    const { translation } = translator.americanToBritish('No Mr. Bond, I expect you to die.');
    assert.include(translation, '<span class="highlight">Mr</span>');
  });

  test('Translate Dr. Grosh will see you now. to British English', () => {
    const { translation } = translator.americanToBritish('Dr. Grosh will see you now.');
    assert.include(translation, '<span class="highlight">Dr</span>');
  });

  test('Translate Lunch is at 12:15 today. to British English', () => {
    const { translation } = translator.americanToBritish('Lunch is at 12:15 today.');
    assert.include(translation, '<span class="highlight">12.15</span>');
  });

  // British to American
  test('Translate We watched the footie match for a while. to American English', () => {
    const { translation } = translator.britishToAmerican('We watched the footie match for a while.');
    assert.include(translation, '<span class="highlight">soccer</span>');
  });

  test('Translate Paracetamol takes up to an hour to work. to American English', () => {
    const { translation } = translator.britishToAmerican('Paracetamol takes up to an hour to work.');
    assert.include(translation, '<span class="highlight">Tylenol</span>');
  });

  test('Translate First, caramelise the onions. to American English', () => {
    const { translation } = translator.britishToAmerican('First, caramelise the onions.');
    assert.include(translation, '<span class="highlight">caramelize</span>');
  });

  test('Translate I spent the bank holiday at the funfair. to American English', () => {
    const { translation } = translator.britishToAmerican('I spent the bank holiday at the funfair.');
    assert.include(translation, '<span class="highlight">carnival</span>');
  });

  test('Translate I had a bicky then went to the chippy. to American English', () => {
    const { translation } = translator.britishToAmerican('I had a bicky then went to the chippy.');
    assert.include(translation, '<span class="highlight">cookie</span>');
  });

  test("Translate I've just got bits and bobs in my bum bag. to American English", () => {
    const { translation } = translator.britishToAmerican("I've just got bits and bobs in my bum bag.");
    assert.include(translation, '<span class="highlight">fanny pack</span>');
  });

  test('Translate The car boot sale at Boxted Airfield was called off. to American English', () => {
    const { translation } = translator.britishToAmerican('The car boot sale at Boxted Airfield was called off.');
    assert.include(translation, '<span class="highlight">swap meet</span>');
  });

  test('Translate Have you met Mrs Kalyani? to American English', () => {
    const { translation } = translator.britishToAmerican('Have you met Mrs Kalyani?');
    assert.include(translation, '<span class="highlight">Mrs.</span>');
  });

  test('Translate Prof Joyner of King\'s College, London. to American English', () => {
    const { translation } = translator.britishToAmerican("Prof Joyner of King's College, London.");
    assert.include(translation, '<span class="highlight">Prof.</span>');
  });

  test('Translate Tea time is usually around 4 or 4.30. to American English', () => {
    const { translation } = translator.britishToAmerican('Tea time is usually around 4 or 4.30.');
    assert.include(translation, '<span class="highlight">4:30</span>');
  });

  // Highlight tests
  test('Highlight translation in Mangoes are my favorite fruit.', () => {
    const { translation } = translator.americanToBritish('Mangoes are my favorite fruit.');
    assert.include(translation, '<span class="highlight">favourite</span>');
  });

  test('Highlight translation in I ate yogurt for breakfast.', () => {
    const { translation } = translator.americanToBritish('I ate yogurt for breakfast.');
    assert.include(translation, '<span class="highlight">yoghurt</span>');
  });

  test('Highlight translation in We watched the footie match for a while.', () => {
    const { translation } = translator.britishToAmerican('We watched the footie match for a while.');
    assert.include(translation, '<span class="highlight">soccer</span>');
  });

  test('Highlight translation in Paracetamol takes up to an hour to work.', () => {
    const { translation } = translator.britishToAmerican('Paracetamol takes up to an hour to work.');
    assert.include(translation, '<span class="highlight">Tylenol</span>');
  });
});