const wdio = require("webdriverio")
const assert = require("assert")
const opciones = require('./emulador')
const archivo = require('fs')

let driver;

async function startDriver() {
  driver = await wdio.remote(opciones);
}

async function login(driver) {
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

async function addToCart(driver) {

  const hamburguer_menu = await driver.$('-android uiautomator:new UiSelector().description("test-Menu")');
  await hamburguer_menu.click();
  console.log("The menu is open");
  const close_button = await driver.$('//android.view.ViewGroup[@content-desc="test-Close"]/android.widget.ImageView');
  await close_button.click();
  console.log("The menu is closed");
  const first_product = await driver.$('-android uiautomator:new UiSelector().text("Sauce Labs Bike Light")');
  await first_product.click();
  const addCart_button = await driver.$('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("ADD TO CART"))');
  await addCart_button.click();
  const cart_option = await driver.$("accessibility id:test-Cart");
  await cart_option.click();
  await driver.pause(4000)
  const remove_button = await driver.$("accessibility id:test-REMOVE");
  await remove_button.click();
  const continueShopping_button = await driver.$("accessibility id:test-CONTINUE SHOPPING");
  await continueShopping_button.click();
  const second_product = await driver.$('-android uiautomator:new UiSelector().text("Sauce Labs Backpack")');
  await second_product.click();
  const backToProducts_buttons = await driver.$("accessibility id:test-BACK TO PRODUCTS");
  await backToProducts_buttons.click();
}


async function runTests() {
  try{
    await startDriver();
    await login(driver);
    await addToCart(driver);
  }catch (error) {
    console.error('The flow fails', error);
  }
}

runTests();



