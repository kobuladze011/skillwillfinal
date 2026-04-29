# Unsplash Gallery App

TypeScript React აპლიკაცია, რომელიც იყენებს Unsplash API-ს და მოიცავს:

- ფოტოების სია მთავარ გვერდზე (`20` ფოტო თითო გვერდზე)
- რეალურ დროში search ინფუთით ფილტრაცია
- debounce ოპტიმიზაცია (ყველა ასოზე მოთხოვნა არ იგზავნება)
- custom infinite scroll (ბიბლიოთეკის გარეშე)
- ფოტოს დეტალების მოდალი (მაღალი რეზოლუციის სურათით)
- caching:
  - keyword search შედეგები (`React Query` cache key-ით)
  - photo details (`React Query` cache key-ით)

## Stack

- React + TypeScript + Vite
- Axios
- TanStack React Query
- MUI

## Setup

1. დააკოპირეთ `.env.example` როგორც `.env`
2. ჩაწერეთ Unsplash access key:

```bash
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

3. გაუშვით პროექტი:

```bash
npm install
npm run dev
```
