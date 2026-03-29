const config = require('../../config.json');
const v = config.validation;

function validateUser(name, email) {
  if (!name || typeof name !== 'string' || name.trim().length < v.minNameLength)
    return `Ім'я обов'язкове і має містити щонайменше ${v.minNameLength} символи`;
  if (name.trim().length > v.maxNameLength)
    return `Ім'я не може перевищувати ${v.maxNameLength} символів`;
  if (email && email.length > v.maxEmailLength)
    return `Email не може перевищувати ${v.maxEmailLength} символів`;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return 'Невірний формат Email';
  return null;
}

function validateProduct(name, price) {
  if (!name || typeof name !== 'string' || name.trim().length < v.minNameLength)
    return `Назва обов'язкова і має містити щонайменше ${v.minNameLength} символи`;
  if (name.trim().length > v.maxProductNameLength)
    return `Назва не може перевищувати ${v.maxProductNameLength} символів`;
  if (price !== undefined && price !== null && price !== '') {
    const p = parseFloat(price);
    if (isNaN(p) || p < 0) return 'Ціна має бути невід\'ємним числом';
    if (p > v.maxPriceValue)  return `Ціна не може перевищувати ${v.maxPriceValue}`;
  }
  return null;
}

function validatePurchase(user_id, product_id, rating) {
  if (!user_id || isNaN(parseInt(user_id)))   return 'Оберіть користувача';
  if (!product_id || isNaN(parseInt(product_id))) return 'Оберіть товар';
  if (rating !== undefined) {
    const r = parseInt(rating);
    if (isNaN(r) || r < 1 || r > 5) return 'Оцінка має бути від 1 до 5';
  }
  return null;
}

module.exports = { validateUser, validateProduct, validatePurchase };
