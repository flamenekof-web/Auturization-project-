import { describe, expect, it } from 'vitest';

import { checkCredentials, validateLogin, validatePassword } from './validation';

describe('validateLogin', () => {
  it('считает пустой логин невалидным', () => {
    expect(validateLogin('   ').valid).toBe(false);
  });

  it('считает email без домена невалидным', () => {
    expect(validateLogin('demo@').valid).toBe(false);
  });

  it('принимает корректный email и игнорирует пробелы по краям', () => {
    const result = validateLogin('  demo@example.com  ');

    expect(result.valid).toBe(true);
    expect(result.message).toBe('');
  });
});

describe('validatePassword', () => {
  it('требует минимум 8 символов', () => {
    expect(validatePassword('De1!').valid).toBe(false);
  });

  it('требует хотя бы одну цифру', () => {
    expect(validatePassword('DemoDemo!').valid).toBe(false);
  });

  it('требует заглавные и строчные буквы', () => {
    expect(validatePassword('demo1234!').valid).toBe(false);
    expect(validatePassword('DEMO1234!').valid).toBe(false);
  });

  it('принимает пароль, соответствующий всем требованиям', () => {
    expect(validatePassword('Demo123!').valid).toBe(true);
  });
});

describe('checkCredentials', () => {
  it('принимает демо-пару логин/пароль', () => {
    expect(checkCredentials({ login: 'demo@example.com', password: 'Demo123!' })).toBe(true);
  });

  it('принимает логин в другом регистре', () => {
    expect(checkCredentials({ login: 'DEMO@EXAMPLE.COM', password: 'Demo123!' })).toBe(true);
  });

  it('отклоняет неверный пароль', () => {
    expect(checkCredentials({ login: 'demo@example.com', password: 'Wrong123!' })).toBe(false);
  });
});