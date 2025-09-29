'use strict';

const form = document.querySelector('form');
const amount = document.querySelector('#amount');
const description = document.querySelector('#description');
const result = document.querySelector('#result');
const footer = document.querySelector('main footer');

const symbols = {
  USD: 'US$',
  GBP: '£',
  EUR: '€',
};

const formatCurrencyBRL = (price) => {
  return Number(price).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

const convertCurrency = (amount, price, symbol) => {
  const converted = formatCurrencyBRL(amount * price);

  description.innerText = `${symbol}1 = ${formatCurrencyBRL(price)}`;
  result.innerText = `${converted}`;

  footer.classList.add('show-result');
};

amount.addEventListener('input', (e) => {
  const hasCharactersRegex = /\D+/g;
  amount.value = amount.value.replace(hasCharactersRegex, '');
});

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const api_url = `https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL?token=e54c6901efba0e9c166684b6f8be27c0a97dfed916790cfa58ad251db3644fa4`;

  try {
    const amount = formData.get('amount');
    const currency = formData.get('currency');

    const values = await fetch(api_url);
    const data = await values.json();

    const price = data[`${currency}BRL`].ask;

    convertCurrency(amount, price, symbols[currency]);
  } catch (error) {
    console.log('Erro API awesomeapi', error);
  }
});
