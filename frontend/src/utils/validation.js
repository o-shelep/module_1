import appConfig from '../config.json';

const v = appConfig.validation;

export function validateUserForm({ name, email }) {
  const errors = {};
  if (!name.trim()) {
    errors.name = "Ім'я обов'язкове";
  } else if (name.trim().length < v.minNameLength) {
    errors.name = `Мінімум ${v.minNameLength} символи`;
  } else if (name.trim().length > v.maxNameLength) {
    errors.name = `Максимум ${v.maxNameLength} символів`;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Невірний формат Email';
  }
  return errors;
}

export function validateProductForm({ name, price }) {
  const errors = {};
  if (!name.trim()) {
    errors.name = "Назва обов'язкова";
  } else if (name.trim().length < v.minNameLength) {
    errors.name = `Мінімум ${v.minNameLength} символи`;
  } else if (name.trim().length > v.maxProductNameLength) {
    errors.name = `Максимум ${v.maxProductNameLength} символів`;
  }
  if (price !== '' && price !== undefined) {
    const p = parseFloat(price);
    if (isNaN(p) || p < 0) errors.price = 'Ціна має бути числом ≥ 0';
    else if (p > v.maxPriceValue) errors.price = `Максимум ${v.maxPriceValue}`;
  }
  return errors;
}

export function validatePurchaseForm({ user_id, product_id }) {
  const errors = {};
  if (!user_id)    errors.user_id    = 'Оберіть користувача';
  if (!product_id) errors.product_id = 'Оберіть товар';
  return errors;
}
