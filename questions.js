/* بنك الأسئلة — 20 سؤال (عربي / English) */
"use strict";
var QUESTIONS = [
  {
    levelClass: "level-easy", answer: 1,
    ar: {
      topic: "الإخراج والحسابات — فصول 1-2", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "console.log(8 + 7);",
      options: ["87", "15", "\"8 + 7\"", "لا يطبع شيئًا"],
      why: "العلامة + بين رقمين بتجمعهم عادي: 8 + 7 = 15."
    },
    en: {
      topic: "Output & Calculations — Chapters 1-2", level: "Easy",
      q: "What is the output of running this code?",
      code: "console.log(8 + 7);",
      options: ["87", "15", "\"8 + 7\"", "It prints nothing"],
      why: "The + sign between two numbers adds them normally: 8 + 7 = 15."
    }
  },
  {
    levelClass: "level-easy", answer: 0,
    ar: {
      topic: "تجميع النصوص — فصول 1-2", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "console.log(\"لغة \" + \"جافاسكربت\");",
      options: ["لغة جافاسكربت", "لغة + جافاسكربت", "جافاسكربت لغة", "خطأ في الكود"],
      why: "العلامة + بين نصين بتلزقهم في بعض، فالناتج «لغة جافاسكربت»."
    },
    en: {
      topic: "Joining Strings — Chapters 1-2", level: "Easy",
      q: "What is the output of running this code?",
      code: "console.log(\"Java\" + \"Script\");",
      options: ["JavaScript", "Java + Script", "ScriptJava", "An error in the code"],
      why: "The + sign between two strings glues them together, so the result is \"JavaScript\"."
    }
  },
  {
    levelClass: "level-easy", answer: 1,
    ar: {
      topic: "أولوية العمليات الحسابية — فصول 1-2", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "console.log(6 + 4 * 2);",
      options: ["20", "14", "24", "12"],
      why: "الضرب بيتنفذ قبل الجمع: 4 × 2 = 8، وبعدين 6 + 8 = 14."
    },
    en: {
      topic: "Order of Operations — Chapters 1-2", level: "Easy",
      q: "What is the output of running this code?",
      code: "console.log(6 + 4 * 2);",
      options: ["20", "14", "24", "12"],
      why: "Multiplication runs before addition: 4 × 2 = 8, then 6 + 8 = 14."
    }
  },
  {
    levelClass: "level-easy", answer: 2,
    ar: {
      topic: "المتغيرات وإعادة الإسناد — فصل 3", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let x = 5;\nx = x + 3;\nconsole.log(x);",
      options: ["5", "3", "8", "53"],
      why: "قيمة x بقت 5 + 3 = 8 بعد إعادة الإسناد، فبيطبع 8."
    },
    en: {
      topic: "Variables & Reassignment — Chapter 3", level: "Easy",
      q: "What is the output of running this code?",
      code: "let x = 5;\nx = x + 3;\nconsole.log(x);",
      options: ["5", "3", "8", "53"],
      why: "After reassignment, x becomes 5 + 3 = 8, so it prints 8."
    }
  },
  {
    levelClass: "level-easy", answer: 2,
    ar: {
      topic: "جملة if — فصل 5", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let score = 90;\nif (score >= 50) {\n  console.log(\"ناجح\");\n}\nconsole.log(\"انتهى\");",
      options: ["«ناجح» فقط", "«انتهى» فقط", "«ناجح» ثم «انتهى»", "لا يطبع شيئًا"],
      why: "الشرط صح (90 أكبر من 50) فبيطبع «ناجح»، وبعدين بيكمل وبيطبع «انتهى»."
    },
    en: {
      topic: "The if Statement — Chapter 5", level: "Easy",
      q: "What is the output of running this code?",
      code: "let score = 90;\nif (score >= 50) {\n  console.log(\"Pass\");\n}\nconsole.log(\"Done\");",
      options: ["\"Pass\" only", "\"Done\" only", "\"Pass\" then \"Done\"", "It prints nothing"],
      why: "The condition is true (90 is greater than 50), so it prints \"Pass\", then carries on and prints \"Done\"."
    }
  },
  {
    levelClass: "level-med", answer: 1,
    ar: {
      topic: "جملة if-else — فصل 6", level: "متوسط",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"زوجي\");\n} else {\n  console.log(\"فردي\");\n}",
      options: ["زوجي", "فردي", "7", "خطأ في الكود"],
      why: "باقي قسمة 7 على 2 هو 1 مش 0، فالشرط غلط وبيتنفذ فرع else وبيطبع «فردي»."
    },
    en: {
      topic: "The if-else Statement — Chapter 6", level: "Medium",
      q: "What is the output of running this code?",
      code: "let n = 7;\nif (n % 2 === 0) {\n  console.log(\"Even\");\n} else {\n  console.log(\"Odd\");\n}",
      options: ["Even", "Odd", "7", "An error in the code"],
      why: "The remainder of 7 divided by 2 is 1, not 0, so the condition is false and the else branch runs, printing \"Odd\"."
    }
  },
  {
    levelClass: "level-med", answer: 1,
    ar: {
      topic: "جملة else if — فصل 7", level: "متوسط",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let grade = 75;\nif (grade >= 90) {\n  console.log(\"ممتاز\");\n} else if (grade >= 75) {\n  console.log(\"جيد جدًا\");\n} else if (grade >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"راسب\");\n}",
      options: ["ممتاز", "جيد جدًا", "ناجح", "راسب"],
      why: "75 مش أكبر من أو تساوي 90، لكنها تساوي 75 بالظبط فبيتحقق الشرط التاني وبيطبع «جيد جدًا»."
    },
    en: {
      topic: "The else if Statement — Chapter 7", level: "Medium",
      q: "What is the output of running this code?",
      code: "let grade = 75;\nif (grade >= 90) {\n  console.log(\"Excellent\");\n} else if (grade >= 75) {\n  console.log(\"Very good\");\n} else if (grade >= 50) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Fail\");\n}",
      options: ["Excellent", "Very good", "Pass", "Fail"],
      why: "75 is not greater than or equal to 90, but it is exactly 75, so the second condition is true and it prints \"Very good\"."
    }
  },
  {
    levelClass: "level-med", answer: 0,
    ar: {
      topic: "العامل المنطقي && — فصل 9", level: "متوسط",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let temp = 30;\nif (temp > 20 && temp < 40) {\n  console.log(\"معتدل\");\n} else {\n  console.log(\"غير معتدل\");\n}",
      options: ["معتدل", "غير معتدل", "30", "لا يطبع شيئًا"],
      why: "الشرطين صح مع بعض: 30 أكبر من 20 وأصغر من 40، فبيطبع «معتدل»."
    },
    en: {
      topic: "The Logical Operator && — Chapter 9", level: "Medium",
      q: "What is the output of running this code?",
      code: "let temp = 30;\nif (temp > 20 && temp < 40) {\n  console.log(\"Moderate\");\n} else {\n  console.log(\"Not moderate\");\n}",
      options: ["Moderate", "Not moderate", "30", "It prints nothing"],
      why: "Both conditions are true together: 30 is greater than 20 and smaller than 40, so it prints \"Moderate\"."
    }
  },
  {
    levelClass: "level-hard", answer: 0,
    ar: {
      topic: "العوامل المنطقية && و || — فصل 9", level: "صعب",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let x = 10;\nif ((x > 5 && x < 8) || x === 10) {\n  console.log(\"نعم\");\n} else {\n  console.log(\"لا\");\n}",
      options: ["نعم", "لا", "خطأ في الكود", "لا يطبع شيئًا"],
      why: "الجزء الأول غلط (10 مش أصغر من 8)، لكن x === 10 صح، ومع || يكفي شرط واحد صح فبيطبع «نعم»."
    },
    en: {
      topic: "The Logical Operators && and || — Chapter 9", level: "Hard",
      q: "What is the output of running this code?",
      code: "let x = 10;\nif ((x > 5 && x < 8) || x === 10) {\n  console.log(\"Yes\");\n} else {\n  console.log(\"No\");\n}",
      options: ["Yes", "No", "An error in the code", "It prints nothing"],
      why: "The first part is false (10 is not smaller than 8), but x === 10 is true, and with || one true condition is enough, so it prints \"Yes\"."
    }
  },
  {
    levelClass: "level-easy", answer: 1,
    ar: {
      topic: "حلقة for — فصل 10", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
      options: ["0 ثم 1 ثم 2", "1 ثم 2 ثم 3", "1 ثم 2 ثم 3 ثم 4", "3 ثم 2 ثم 1"],
      why: "الحلقة بتبدأ من 1 وبتقف عند 3، فبتطبع 1 و2 و3 كل واحد في سطر."
    },
    en: {
      topic: "The for Loop — Chapter 10", level: "Easy",
      q: "What is the output of running this code?",
      code: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
      options: ["0 then 1 then 2", "1 then 2 then 3", "1 then 2 then 3 then 4", "3 then 2 then 1"],
      why: "The loop starts at 1 and stops at 3, so it prints 1, 2 and 3, each on its own line."
    }
  },
  {
    levelClass: "level-med", answer: 2,
    ar: {
      topic: "التجميع داخل الحلقة — فصل 10", level: "متوسط",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let sum = 0;\nfor (let i = 1; i <= 4; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);",
      options: ["4", "9", "10", "24"],
      why: "الحلقة بتجمع 1 + 2 + 3 + 4 على sum، فالمجموع النهائي 10."
    },
    en: {
      topic: "Accumulating Inside a Loop — Chapter 10", level: "Medium",
      q: "What is the output of running this code?",
      code: "let sum = 0;\nfor (let i = 1; i <= 4; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);",
      options: ["4", "9", "10", "24"],
      why: "The loop adds 1 + 2 + 3 + 4 into sum, so the final total is 10."
    }
  },
  {
    levelClass: "level-easy", answer: 1,
    ar: {
      topic: "الدوال — فصل 12", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "function sayHi() {\n  console.log(\"مرحبا\");\n}\nsayHi();",
      options: ["لا يطبع شيئًا", "مرحبا", "خطأ في الكود", "sayHi"],
      why: "استدعاء sayHi() بينفذ اللي جوه الدالة، فبيطبع «مرحبا»."
    },
    en: {
      topic: "Functions — Chapter 12", level: "Easy",
      q: "What is the output of running this code?",
      code: "function sayHi() {\n  console.log(\"Hello\");\n}\nsayHi();",
      options: ["It prints nothing", "Hello", "An error in the code", "sayHi"],
      why: "Calling sayHi() runs what is inside the function, so it prints \"Hello\"."
    }
  },
  {
    levelClass: "level-med", answer: 2,
    ar: {
      topic: "الدوال وقيم الإرجاع — فصل 13", level: "متوسط",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "function double(n) {\n  return n * 2;\n}\nconsole.log(double(6));",
      options: ["6", "8", "12", "undefined"],
      why: "الدالة بترجع ضعف الرقم: 6 × 2 = 12، وconsole.log بيطبع القيمة المرجعة."
    },
    en: {
      topic: "Functions & Return Values — Chapter 13", level: "Medium",
      q: "What is the output of running this code?",
      code: "function double(n) {\n  return n * 2;\n}\nconsole.log(double(6));",
      options: ["6", "8", "12", "undefined"],
      why: "The function returns double the number: 6 × 2 = 12, and console.log prints the returned value."
    }
  },
  {
    levelClass: "level-med", answer: 0,
    ar: {
      topic: "الأعداد العشوائية — فصل 13", level: "متوسط",
      q: "ما المدى الذي تقع فيه القيم التي تُرجعها الدالة Math.random()؟",
      code: null,
      options: ["من 0 إلى أقل من 1", "من 1 إلى 100", "أعداد صحيحة من 0 إلى 9", "من -1 إلى 1"],
      why: "الدالة Math.random() بترجع دايمًا رقم عشري من 0 (شامل) إلى أقل من 1."
    },
    en: {
      topic: "Random Numbers — Chapter 13", level: "Medium",
      q: "In which range do the values returned by Math.random() fall?",
      code: null,
      options: ["From 0 up to less than 1", "From 1 to 100", "Whole numbers from 0 to 9", "From -1 to 1"],
      why: "Math.random() always returns a decimal number from 0 (inclusive) up to less than 1."
    }
  },
  {
    levelClass: "level-med", answer: 1,
    ar: {
      topic: "أنواع البيانات typeof — فصل 15", level: "متوسط",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "console.log(typeof \"123\");",
      options: ["number", "string", "boolean", "undefined"],
      why: "القيمة \"123\" محطوطة بين علامات تنصيص فهي نص string حتى لو شكلها رقم."
    },
    en: {
      topic: "Data Types: typeof — Chapter 15", level: "Medium",
      q: "What is the output of running this code?",
      code: "console.log(typeof \"123\");",
      options: ["number", "string", "boolean", "undefined"],
      why: "The value \"123\" is wrapped in quotes, so it is a string even though it looks like a number."
    }
  },
  {
    levelClass: "level-hard", answer: 1,
    ar: {
      topic: "المقارنة == و === — فصل 15", level: "صعب",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "console.log(5 == \"5\");\nconsole.log(5 === \"5\");",
      options: ["true ثم true", "true ثم false", "false ثم true", "false ثم false"],
      why: "العلامة == بتقارن القيمة بس فالناتج true، أما === بتقارن القيمة والنوع فالناتج false لأن واحد رقم والتاني نص."
    },
    en: {
      topic: "Comparing == and === — Chapter 15", level: "Hard",
      q: "What is the output of running this code?",
      code: "console.log(5 == \"5\");\nconsole.log(5 === \"5\");",
      options: ["true then true", "true then false", "false then true", "false then false"],
      why: "== compares the value only, so the result is true, while === compares both value and type, so the result is false because one is a number and the other is a string."
    }
  },
  {
    levelClass: "level-hard", answer: 1,
    ar: {
      topic: "التحويل بين الأنواع — فصل 15", level: "صعب",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "console.log(\"5\" + 3);\nconsole.log(Number(\"5\") + 3);",
      options: ["8 ثم 8", "53 ثم 8", "53 ثم 53", "خطأ في الكود"],
      why: "النص + رقم بيتلزقوا فالناتج 53، وبعد التحويل بـ Number بيبقوا رقمين بيجمعوا 8."
    },
    en: {
      topic: "Type Conversion — Chapter 15", level: "Hard",
      q: "What is the output of running this code?",
      code: "console.log(\"5\" + 3);\nconsole.log(Number(\"5\") + 3);",
      options: ["8 then 8", "53 then 8", "53 then 53", "An error in the code"],
      why: "\"5\" + 3 glues the string and the number together giving \"53\", while after converting with Number() they become two numbers that add up to 8."
    }
  },
  {
    levelClass: "level-easy", answer: 1,
    ar: {
      topic: "المصفوفات والفهرسة — فصل 16", level: "سهل",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let colors = [\"أحمر\", \"أخضر\", \"أزرق\"];\nconsole.log(colors[1]);",
      options: ["أحمر", "أخضر", "أزرق", "undefined"],
      why: "الفهرسة بتبدأ من 0، فالعنصر رقم 1 هو التاني في المصفوفة: «أخضر»."
    },
    en: {
      topic: "Arrays & Indexing — Chapter 16", level: "Easy",
      q: "What is the output of running this code?",
      code: "let colors = [\"Red\", \"Green\", \"Blue\"];\nconsole.log(colors[1]);",
      options: ["Red", "Green", "Blue", "undefined"],
      why: "Indexing starts at 0, so element number 1 is the second item in the array: \"Green\"."
    }
  },
  {
    levelClass: "level-hard", answer: 2,
    ar: {
      topic: "طول المصفوفة — فصل 16", level: "صعب",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let nums = [10, 20, 30, 40];\nconsole.log(nums[nums.length - 1]);",
      options: ["10", "30", "40", "undefined"],
      why: "طول المصفوفة 4، فالفهرس 4 - 1 = 3 وهو آخر عنصر وقيمته 40."
    },
    en: {
      topic: "Array Length — Chapter 16", level: "Hard",
      q: "What is the output of running this code?",
      code: "let nums = [10, 20, 30, 40];\nconsole.log(nums[nums.length - 1]);",
      options: ["10", "30", "40", "undefined"],
      why: "The array length is 4, so the index 4 - 1 = 3 is the last element, and its value is 40."
    }
  },
  {
    levelClass: "level-hard", answer: 1,
    ar: {
      topic: "المصفوفات مع حلقة for — فصل 16", level: "صعب",
      q: "ما ناتج تنفيذ هذا الكود؟",
      code: "let arr = [2, 4, 6];\nlet total = 0;\nfor (let i = 0; i < arr.length; i++) {\n  total = total + arr[i];\n}\nconsole.log(total);",
      options: ["6", "12", "24", "0"],
      why: "الحلقة بتلف على عناصر المصفوفة كلها وبتجمعهم: 2 + 4 + 6 = 12."
    },
    en: {
      topic: "Arrays with a for Loop — Chapter 16", level: "Hard",
      q: "What is the output of running this code?",
      code: "let arr = [2, 4, 6];\nlet total = 0;\nfor (let i = 0; i < arr.length; i++) {\n  total = total + arr[i];\n}\nconsole.log(total);",
      options: ["6", "12", "24", "0"],
      why: "The loop goes through all the array elements and adds them up: 2 + 4 + 6 = 12."
    }
  }
];
