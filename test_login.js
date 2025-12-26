const wdio = require("webdriverio")
const assert = require("assert")
const opciones = require('./emulador')
const archivo = require('fs')

async function login() {
  const driver = await wdio.remote(opciones)

  const login_user = await driver.$("-android uiautomator:new UiSelector().text(\"standard_user\")");
  await login_user.click();
  await driver.execute('mobile: swipeGesture', {
    left: 0,
    top: 800,
    width: 1080,
    height: 800,
    direction: 'up',
    percent: 0.7
  });
  const login_password = await driver.$("-android uiautomator:new UiSelector().text(\"secret_sauce\")");
  await login_password.click();
  const login_button = await driver.$("accessibility id:test-LOGIN");
  await login_button.click();
  const products_page = await driver.$('-android uiautomator:new UiSelector().text("PRODUCTS")');
  if (products_page.isDisplayed()){
    console.log("The user log in succesfully");
  }else{
  console.log("The user cannot log in");
  }
}

login();






