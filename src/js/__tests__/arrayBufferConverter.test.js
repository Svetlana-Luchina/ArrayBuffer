import ArrayBufferConverter from '../arrayBufferConverter';
import getBuffer from '../getBuffer';

describe('Класс ArrayBufferConverter', () => {
  it('должен загружать буфер и преобразовывать его в строку', () => {
    const converter = new ArrayBufferConverter();
    const buffer = getBuffer();
    converter.load(buffer);
    const result = converter.toString();
    const expected = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    expect(result).toBe(expected);
  });

  it('должен возвращать пустую строку, если буфер не загружен', () => {
    const converter = new ArrayBufferConverter();
    expect(converter.toString()).toBe('');
  });

  it('должен сохранять переданный буфер в свойстве buffer', () => {
    const converter = new ArrayBufferConverter();
    const buffer = getBuffer();
    converter.load(buffer);
    expect(converter.buffer).toBe(buffer);
  });
});