const opciones = {
  path: '/wd/hub',
  port: 4723,
  capabilities: {
    "platformName": "Android",
    "appium:platformVersion": "16",
    "appium:deviceName": "Medium_Phone_API_36.0",
    "appium:app": "C:\\APKs\\Android.SauceLabs.Mobile.Sample.app.2.7.1.apk",
    "appium:appPackage": "com.swaglabsmobileapp",
    "appium:appActivity": ".SplashActivity",
    "appium:automationName": "UiAutomator2"
  }
}; //se llama el puerto, el path y las capabilities del Appium inspector, para no necesitarlo conectado.

module.exports = opciones