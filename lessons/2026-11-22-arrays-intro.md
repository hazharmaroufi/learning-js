# جلسه‌ی ۲۲ نوامبر ۲۰۲۶ — شروع آرایه‌ها (هفته ۲، روز ۳، بخش اول)

منبع: javascript.info ← Arrays

## حدس‌ها
```js
const tools = ["Drill", "Saw", "Grinder"];
tools[0];       // "Drill"
tools[3];       // undefined
tools.length;   // 3
```
هر سه درست ✅
- اندیس از `0` شروع می‌شود، پس آخرین خانه همیشه `length - 1` است.

```js
const shop = ["Drill"];
const copy = shop;
copy.push("Saw");
shop;                          // ["Drill", "Saw"]
shop === ["Drill", "Saw"];     // false
```
هر دو درست، با دلیل ✅

## قانون‌ها
1. آرایه رفرنس تایپ است؛ در واقع نوع خاصی از آبجکت که خانه‌هایش شماره دارند.
2. هر چیزی که درباره‌ی آبجکت یاد گرفتم (رفرنس، مقایسه، shallow و deep copy) برای آرایه هم صدق می‌کند.
3. `push` یک خانه به **آخر** آرایه اضافه می‌کند.

## تمرین ساختنی — `products.js`
آرایه‌ای از آبجکت‌ها (شکل فهرست محصولات هر فروشگاه):

```js
console.log(products[1].name);                      // محصول دوم
console.log(products.length);                       // تعداد
console.log(products[products.length - 1].price);   // آخرین، حتی بعد از push
```

نکته‌ها:
- `products.length - 1` به‌جای عدد ثابت: کد با اضافه شدن محصول هم درست می‌ماند.
- `push` قبل از `console.log`ها بود، پس «قبل و بعد» دیده نشد. برای دیدن اثر یک تغییر: چاپ ← تغییر ← دوباره چاپ.
- یکسان بودن نوشتار داده مهم است: `"Fruits"` و `"vegetables"`. جاوااسکریپت به حروف بزرگ و کوچک حساس است؛ `"Vegetables" === "vegetables"` می‌شود `false`. وقتی بعداً بر اساس دسته فیلتر کنیم، این باگ می‌شود.

## مرور از سایت (۱۰ دقیقه)
صفحه‌ی **Arrays**: از اول تا آخر بخش **Methods pop/push, shift/unshift**.

## قدم بعدی
`pop`، `shift`، `unshift` و حلقه‌ی `for...of` روی همین آرایه‌ی `products`.
