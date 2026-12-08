# Robotics Club Arcade

სკოლის რობოტიკის კლუბის თამაშების სივრცე — MakeCode Arcade თამაშები და მოსწავლეთა რეიტინგი.

## რა არის ამ ვერსიაში
- ქართული, მობილურზე მორგებული თამაშების გვერდი;
- MakeCode Arcade თამაშის ჩასასმელი ადგილი;
- ფსევდონიმითა და ქულით შედეგის გაგზავნის ფორმა;
- TOP 10 რეიტინგი;
- Google Sheets-ზე დაფუძნებული ქულების საცავი (Google Apps Script).

## 1. საიტის ჩართვა GitHub Pages-ით
1. გახსენი Repository → Settings → Pages.
2. Build and deployment-ში აირჩიე Deploy from a branch.
3. Branch: main, folder: /(root) → Save.
4. რამდენიმე წუთში საიტი გამოჩნდება მისამართზე:
   https://sofiosomkhisvili.github.io/robotics-club-arcade/

## 2. Google Sheets-ის მომზადება
1. შექმენი ახალი Google Sheet, მაგალითად Robotics Club Arcade Scores.
2. მისამართში /d/ და /edit შორის არსებული ტექსტი არის Sheet ID.
3. გახსენი Extensions → Apps Script.
4. ჩასვი google-apps-script/Code.gs ფაილის კოდი.
5. კოდში SPREADSHEET_ID მნიშვნელობა შეცვალე შენი Sheet ID-ით.
6. აირჩიე Deploy → New deployment → Web app.
7. აირჩიე Execute as: Me და Who has access: Anyone. ეს საჯარო საიტიდან ქულების გაგზავნას უზრუნველყოფს; გამოიყენე მხოლოდ სკოლის მიერ ნებადართული ანგარიშით.
8. Deploy-ის შემდეგ დააკოპირე Web app-ის URL, რომელიც /exec-ით მთავრდება.

## 3. საიტის დაკავშირება Google Sheets-თან
app.js ფაილის დასაწყისში API_URL მნიშვნელობას მიანიჭე მიღებული Web App URL. შეინახე ცვლილება GitHub-ში.

## 4. MakeCode Arcade თამაშის ჩასმა
app.js-ში GAME_EMBED_URL მნიშვნელობას მიანიჭე MakeCode Arcade-ის თამაშის ვებ-ვერსიის Embed URL. გადაამოწმე, რომ ის iframe-ში იხსნება.

## მნიშვნელოვანი — ქულების სანდოობა
ეს არის საწყისი პროტოტიპი: მოთამაშე შედეგს ხელით უთითებს, ამიტომ ქულა ავტომატურად არ მოწმდება და შესაძლებელია არასწორი მონაცემის გაგზავნა. საჯარო კონკურსისთვის შემდეგ ეტაპზე დავამატოთ თამაშიდან ქულის ავტომატური გადაცემა და სერვერული შემოწმება. არ გამოაქვეყნო მოსწავლეთა ნამდვილი სახელები, გვარები, ელფოსტა ან სხვა პირადი მონაცემები — გამოიყენეთ მხოლოდ კლუბური ფსევდონიმები.

## ფაილები
- index.html — საიტის სტრუქტურა და ქართული ტექსტები
- styles.css — ვიზუალური დიზაინი
- app.js — თამაშის ჩასმა, ქულის გაგზავნა და რეიტინგის ჩვენება
- google-apps-script/Code.gs — Google Sheets-ის backend
