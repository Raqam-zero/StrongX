export type BlogCategory = "Excersice" | "Weight loss" | "Nutrition";

export interface BlogBodyBlock {
  type: "h2" | "h3" | "h4" | "p" | "list";
  text?: string;
  isDisplay?: boolean;
  ordered?: boolean;
  items?: string[];
}

export interface BlogPostData {
  slug: string;
  category: BlogCategory;
  chipColor: string;
  title: string;
  date: string;
  author: string;
  avatar: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  blocks: BlogBodyBlock[];
}

export const BLOG_POSTS: BlogPostData[] = [
  {
    "slug": "conquering-consistency-how-to-make-exercise-a-habit-you-love",
    "category": "Excersice",
    "chipColor": "rgb(224, 45, 45)",
    "title": "CONQUERING CONSISTENCY: HOW TO MAKE EXERCISE A HABIT YOU LOVE",
    "date": "Jun 28, 2024",
    "author": "Benjamin",
    "avatar": "/images/M5XUWRiN6b0DnOOtZSIYrDN5TQ.jpg",
    "cover": "/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg",
    "coverWidth": 24,
    "coverHeight": 24,
    "blocks": [
      {
        "type": "h4",
        "text": "CONQUERING CONSISTENCY: HOW TO MAKE EXERCISE A HABIT YOU LOVE",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "We all know the drill. The new year rolls around, resolutions are made, and gym memberships skyrocket. But then, slowly but surely, motivation dwindles, and those once-packed gyms become ghost towns.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "So, what's the secret to breaking the cycle and making exercise a consistent part of your life? Here's the truth: it's not about sheer willpower (although that can help!). It's about building habits you actually enjoy and that fit seamlessly into your lifestyle.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Forget forcing yourself onto a treadmill if you hate running. The key is finding activities you genuinely enjoy. Do you crave the outdoors? Explore hiking, biking, or team sports. Love the energy of a group setting? Group fitness classes or dance workouts might be your jam. Experiment and discover what sparks joy –– movement shouldn't feel like punishment!",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Don't overwhelm yourself by trying to overhaul your entire routine overnight. Start small and gradually increase the duration and intensity of your workouts. Aim for just 15-20 minutes of exercise a few times a week, and build from there. Consistency is key, so focus on making those shorter sessions a regular habit.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Schedule your workouts like important appointments. Block out time in your calendar, set reminders, and prepare your workout clothes the night before. This reduces the chance of excuses derailing your plans.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Find a workout buddy! Having someone to hold you accountable and share the experience with can be a huge motivator. You can push each other, celebrate milestones together, and make exercise a social activity you look forward to.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Positive reinforcement goes a long way. Celebrate your achievements! Did you finally master that challenging exercise? Treat yourself to a healthy smoothie or a new workout outfit. But remember, the true reward is the amazing feeling you get from taking care of your body.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Convenience is king. Choose activities that fit easily into your schedule. Can't make it to the gym? No problem! Plenty of effective bodyweight exercises or workout videos can be done from the comfort of your home.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Rest and recovery are crucial. Don't push yourself to the point of exhaustion. Schedule rest days, and pay attention to your body's signals. Feeling a niggling pain? Take a break, modify the exercise, or consult a doctor.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Life throws curveballs. Be flexible with your routine. Unexpected events might disrupt your plans, but don't let that derail your progress. A missed workout here and there won't shatter your goals. Just get back on track at your next opportunity.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember, consistency is key to making exercise a lifelong habit. Find what works for you, celebrate your progress, and enjoy the journey towards a healthier, happier you!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "weight-loss-a-sustainable-approach-for-a-healthier-you",
    "category": "Weight loss",
    "chipColor": "rgb(227, 103, 14)",
    "title": "WEIGHT LOSS: A SUSTAINABLE APPROACH FOR A HEALTHIER YOU",
    "date": "Jun 26, 2024",
    "author": "Jessica",
    "avatar": "/images/1truMc5QP39C9H84qQJEuMaH3M.jpg",
    "cover": "/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg",
    "coverWidth": 20,
    "coverHeight": 30,
    "blocks": [
      {
        "type": "h4",
        "text": "WEIGHT LOSS: A SUSTAINABLE APPROACH FOR A HEALTHIER YOU",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Let's talk about weight loss! It's a common goal for many, but navigating the world of fad diets and unrealistic expectations can be discouraging. This blog post aims to shed light on a sustainable approach to weight loss, focusing on healthy habits that empower you to reach your goals and transform your relationship with food and exercise.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Weight loss is more than just a number on the scale. It's about creating a healthier lifestyle that promotes long-term well-being. Focus on feeling good, gaining energy, and building sustainable habits, rather than striving for quick fixes.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Ditch the restrictive diets! Sustainable weight loss involves nourishing your body with wholesome foods. Prioritize fruits, vegetables, whole grains, lean proteins, and healthy fats. These provide essential nutrients to keep you energized and feeling satisfied.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Small changes can lead to big results. Instead of completely eliminating your favorite foods, focus on healthier alternatives. Swap sugary drinks for water or unsweetened tea, choose whole wheat bread over white, and opt for lean protein sources like grilled chicken or fish instead of fried options.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Portion control is key. Use a smaller plate, focus on filling half your plate with vegetables, and incorporate lean protein and whole grains for a balanced and satisfying meal.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Exercise is a crucial component of weight loss. It burns calories, builds muscle, and boosts metabolism. Find activities you enjoy, whether it's brisk walking, dancing, swimming, or strength training. Aim for at least 150 minutes of moderate-intensity exercise or 75 minutes of vigorous-intensity exercise per week.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Focus on creating healthy habits you can maintain for the long term. Cook more meals at home, plan your snacks in advance, and stay hydrated throughout the day. These small changes can significantly impact your weight loss journey.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Having a support system can make all the difference. Consider working with a registered dietitian or certified personal trainer for personalized guidance and motivation.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Weight loss isn't just about the number on the scale. Celebrate your non-scale victories! More energy, improved sleep, increased strength, and a more positive body image are all fantastic achievements to acknowledge.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember, weight loss is a journey, and there will be setbacks along the way. Be kind to yourself, learn from setbacks, and recommit to your goals. Embrace a healthy lifestyle, and sustainable weight loss will naturally follow.",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "fuel-your-fitness-a-guide-to-nutrition-for-peak-performance",
    "category": "Nutrition",
    "chipColor": "rgb(42, 153, 11)",
    "title": "FUEL YOUR FITNESS: A GUIDE TO NUTRITION FOR PEAK PERFORMANCE",
    "date": "Jun 23, 2024",
    "author": "David",
    "avatar": "/images/AwxeZHpMMezuJ65PAsOHYslnNg.jpg",
    "cover": "/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg",
    "coverWidth": 20,
    "coverHeight": 20,
    "blocks": [
      {
        "type": "h4",
        "text": "FUEL YOUR FITNESS: A GUIDE TO NUTRITION FOR PEAK PERFORMANCE",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "You hit the gym, you push yourself hard, but the results seem elusive. The missing piece? Nutrition! Food is the fuel that powers your workouts and fuels your recovery. In this blog post, we'll explore how to leverage nutrition to optimize your fitness journey.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Macronutrients, or macros for short, are the three main categories of nutrients your body needs: carbohydrates, protein, and fat. Each plays a crucial role in performance and recovery. Aim to personalize your macro intake based on your fitness goals and activity level.",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Carbohydrates: Provide readily available energy for your workouts. Focus on complex carbs like whole grains, fruits, and vegetables, which offer sustained energy and essential fiber."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Protein: The building blocks of muscle! Protein is essential for muscle repair and growth. Include lean protein sources like chicken, fish, beans, and lentils in your diet."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Healthy Fats: Don't fear fat! Healthy fats like those found in avocados, nuts, and olive oil support hormone production, cell function, and satiety."
        ]
      },
      {
        "type": "p",
        "text": "While macros provide the bulk of energy, micronutrients like vitamins and minerals are vital for optimal health and performance. Aim for a colorful plate filled with fruits, vegetables, and whole grains to ensure you're getting a variety of micronutrients.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "What you eat before your workout sets the stage for success. Choose a snack that provides a balance of carbs and protein to fuel your body and prevent pre-workout jitters. Aim for something easily digestible, like a banana with almond butter or Greek yogurt with berries.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "The post-workout window is a prime time for muscle repair and growth. Consume a meal or snack rich in protein and carbohydrates within 30-45 minutes of finishing your workout. This helps rebuild muscle tissue and replenish glycogen stores.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Water is essential for every bodily function, including exercise performance. Stay hydrated throughout the day, and aim to drink even more during and after workouts to replace fluids lost through sweat.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "While these are core principles, remember that nutrition is a personal journey. Experiment with different foods, find what works for your body and preferences, and don't be afraid to seek guidance from a registered dietitian for personalized advice.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember, food is your ally, not your enemy. By making smart nutritional choices, you can unlock your full fitness potential and feel your best!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "ignite-your-fitness-journey-exercise-essentials-for-everyone",
    "category": "Excersice",
    "chipColor": "rgb(224, 45, 45)",
    "title": "IGNITE YOUR FITNESS JOURNEY: EXERCISE ESSENTIALS FOR EVERYONE",
    "date": "Jun 22, 2024",
    "author": "Benjamin",
    "avatar": "/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg",
    "cover": "/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg",
    "coverWidth": 400,
    "coverHeight": 267,
    "blocks": [
      {
        "type": "h4",
        "text": "IGNITE YOUR FITNESS JOURNEY: EXERCISE ESSENTIALS FOR EVERYONE",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Welcome to the exciting world of fitness! Whether you're a seasoned gym rat or just starting out, exercise is a powerful tool for transforming your health and well-being. But with so much information out there, it can be overwhelming to know where to begin. This blog post will serve as your one-stop shop for exercise essentials, guiding you towards a safe and effective fitness routine.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "The first step is identifying your \"why.\" What motivates you to get moving? Do you want to boost your energy levels, build muscle, or simply feel better overall? Having a clear goal will keep you engaged and focused throughout your fitness journey.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Don't get stuck in a rut! Our bodies thrive on variety. Explore different exercise types like cardio, strength training, and flexibility exercises. This keeps workouts interesting and challenges your body in new ways.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Mastering proper form is crucial to prevent injuries and maximize results. Focus on core exercises that engage your entire body, like squats, lunges, and push-ups. Consider consulting a certified trainer for personalized guidance, especially for beginners.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Cardio, or aerobic exercise, gets your heart pumping and improves overall cardiovascular health. From brisk walking and swimming to cycling and dancing, there are countless ways to get your cardio fix. Aim for at least 150 minutes of moderate-intensity cardio or 75 minutes of vigorous-intensity cardio per week.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Strength training doesn't just mean bodybuilders! It's essential for building muscle mass, which strengthens bones, boosts metabolism, and improves everyday functionality. Free weights, resistance bands, and bodyweight exercises are all excellent options. Start with lighter weights and gradually increase intensity as you get stronger.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Rest and recovery are just as important as exercise itself. Don't push yourself to the point of exhaustion. Schedule rest days, listen to your body's signals, and don't be afraid to modify exercises or take breaks when needed.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Consistency is key to reaping the long-term benefits of exercise. Find a workout schedule that fits your lifestyle and stick to it as much as possible. Schedule your workouts in advance, find a workout buddy for motivation, and celebrate your achievements along the way.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember, fitness is a journey, not a destination. Embrace the process, enjoy the challenge, and most importantly, have fun!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "fuel-your-fitness-power-up-your-performance-with-nutrition",
    "category": "Nutrition",
    "chipColor": "rgb(42, 153, 11)",
    "title": "FUEL YOUR FITNESS: POWER UP YOUR PERFORMANCE WITH NUTRITION",
    "date": "Jun 20, 2024",
    "author": "David",
    "avatar": "/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg",
    "cover": "/images/GNv045KLQUmm54874W7zwDbBFk.jpg",
    "coverWidth": 400,
    "coverHeight": 225,
    "blocks": [
      {
        "type": "h4",
        "text": "FUEL YOUR FITNESS: POWER UP YOUR PERFORMANCE WITH NUTRITION",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "You hit the gym, you push yourself hard, but the results seem elusive. The missing piece? Nutrition! Food is the fuel that powers your workouts and fuels your recovery. Here's how to optimize your diet to unlock your full fitness potential:",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Macronutrients – carbohydrates, protein, and fat – form the foundation of a healthy diet. Each plays a crucial role:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Carbohydrates: Provide readily available energy for exercise. Focus on complex carbs like whole grains, fruits, and vegetables for sustained energy."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Protein: Essential for building and repairing muscle tissue. Aim for lean protein sources like chicken, fish, legumes, and eggs."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Healthy Fats: Don't fear fat! It provides satiety, supports hormone production, and aids in nutrient absorption. Choose healthy fats found in avocados, nuts, seeds, and olive oil."
        ]
      },
      {
        "type": "p",
        "text": "Vitamins and minerals, though needed in smaller quantities, are vital for optimal health and performance. They work in synergy with macronutrients to support various bodily functions. Include a variety of fruits, vegetables, and whole grains in your diet to ensure you're getting a full spectrum of micronutrients.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "What you eat before your workout sets the stage for success. Aim for a meal or snack that's easily digestible and provides a mix of carbs and protein. Examples include fruits with yogurt, a whole-wheat toast with nut butter, or a banana with protein powder.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "The post-workout window is crucial for muscle repair and growth. Consume a meal or snack rich in protein and carbohydrates within 30-60 minutes of finishing your workout. This could be grilled chicken with brown rice and vegetables or a protein smoothie with fruit and spinach.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Water is essential for optimal body function, especially during exercise. Aim to drink plenty of water throughout the day, even before you feel thirsty. Keep a reusable water bottle with you and sip regularly.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "While these are general guidelines, individual needs may vary. Consider consulting a registered dietitian to create a personalized nutrition plan tailored to your specific fitness goals and preferences.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Focus on building healthy eating habits that you can maintain for the long haul. Don't deprive yourself – allow for occasional treats in moderation. Meal prepping can save you time and ensure you have healthy options readily available.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember, food is your ally, not your enemy. By making smart dietary choices, you can unlock your full fitness potential and feel your best!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "shedding-pounds-gaining-confidence-practical-weight-loss-strategies-for-lasting-results",
    "category": "Weight loss",
    "chipColor": "rgb(227, 103, 14)",
    "title": "SHEDDING POUNDS, GAINING STRENGTH: A FITNESS-FOCUSED WEIGHT LOSS BLOG",
    "date": "Jun 20, 2024",
    "author": "Jessica",
    "avatar": "/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg",
    "cover": "/images/7PJVGnY09RfKBhhKU3JYZnlkuU.png",
    "coverWidth": 400,
    "coverHeight": 187,
    "blocks": [
      {
        "type": "h4",
        "text": "SHEDDING POUNDS, GAINING STRENGTH: A FITNESS-FOCUSED WEIGHT LOSS BLOG",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "The desire for a healthier, trimmer you is a common fitness goal. But navigating the world of weight loss can be overwhelming. This blog cuts through the noise, offering practical strategies and debunking myths to empower you on your weight loss journey.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Shedding pounds quickly might sound appealing, but crash diets often lead to yo-yo dieting and frustration. Instead, set SMART goals: Specific, Measurable, Achievable, Relevant, and Time-bound. Aim for a gradual weight loss of 1-2 pounds per week, a pace that's more sustainable and promotes long-term healthy habits.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Weight loss boils down to simple math: burn more calories than you consume. However, drastic calorie restriction can backfire, slowing your metabolism and making weight loss difficult. Consult a healthcare professional or registered dietitian to determine a safe and effective calorie deficit for you.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Focus on nutrient-dense, whole foods that keep you feeling fuller for longer. Here are some key strategies:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Prioritize Protein: Protein increases satiety and helps preserve muscle mass, which is crucial for burning calories. Include lean protein sources like chicken, fish, beans, and lentils in your meals."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Embrace Complex Carbs: Ditch refined carbs like white bread and sugary treats. Opt for complex carbs like whole grains, fruits, and vegetables that provide sustained energy and essential fiber."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Healthy Fats are Your Friend: Don't fear healthy fats! Include healthy fats from avocado, nuts, seeds, and fatty fish in your diet. They promote satiety, support hormone production, and aid in nutrient absorption."
        ]
      },
      {
        "type": "p",
        "text": "Portion control is key to managing calorie intake. Here are some tips:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Utilize Measuring Tools: Use measuring cups and spoons to ensure you're consuming the intended serving sizes."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Downsize Your Plates: Opt for smaller plates to trick your brain into feeling satisfied with a smaller portion."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Mindful Eating: Eat slowly, savoring each bite. This allows your body to register satiety cues, preventing overeating."
        ]
      },
      {
        "type": "p",
        "text": "Exercise isn't just about burning calories; it builds muscle, which boosts your metabolism and helps you burn more calories even at rest. Engage in a combination of cardio and strength training:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Cardio: Aim for at least 150 minutes of moderate-intensity cardio or 75 minutes of vigorous-intensity cardio per week."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Strength Training: Incorporate strength training exercises 2-3 times per week to build muscle mass and increase your metabolic rate."
        ]
      },
      {
        "type": "p",
        "text": "Weight loss is a journey, not just a destination. Celebrate non-scale victories to stay motivated. This could include increased energy levels, improved sleep, fitting into old clothes, or simply feeling stronger and more confident.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember: Weight loss is a personal journey. Be patient with yourself, focus on developing healthy habits, and reach out to a healthcare professional or registered dietitian for personalized guidance.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Stay tuned for future blog posts where we'll explore healthy meal prep strategies, debunk common weight loss myths, and provide tips for overcoming weight loss plateaus!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "build-a-sustainable-fitness-routine-you-ll-actually-enjoy",
    "category": "Excersice",
    "chipColor": "rgb(224, 45, 45)",
    "title": "UNLOCK YOUR FITNESS POTENTIAL: ESSENTIAL EXERCISE KNOWLEDGE FOR EVERYONE",
    "date": "Jun 19, 2024",
    "author": "Benjamin",
    "avatar": "/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg",
    "cover": "/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg",
    "coverWidth": 400,
    "coverHeight": 266,
    "blocks": [
      {
        "type": "h4",
        "text": "UNLOCK YOUR FITNESS POTENTIAL: ESSENTIAL EXERCISE KNOWLEDGE FOR EVERYONE",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Welcome fitness enthusiasts of all levels! This blog is your one-stop shop for exercise knowledge, designed to empower you to reach your fitness goals. Whether you're a seasoned gym rat or a complete beginner, understanding the fundamentals of exercise is key to maximizing your results and staying motivated.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Our bodies are incredible machines, and exercise is the language they understand best. When we engage in physical activity, we trigger a cascade of physiological changes that benefit our overall health and well-being. Here's a glimpse into the science behind exercise:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Muscle Building and Strength Training: Lifting weights or using resistance bands challenges your muscles, prompting them to adapt and grow stronger. This not only improves your physique but also enhances your metabolism and functional strength for everyday activities."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Cardiovascular Health: Aerobic exercise, like running, swimming, or cycling, strengthens your heart and lungs, improving their efficiency in delivering oxygen throughout your body. This translates to better endurance, stamina, and overall cardiovascular health."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Weight Management: Exercise burns calories, which can be crucial for weight management and preventing obesity. Combining cardio with strength training further boosts your metabolism, helping you maintain a healthy weight."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Mental Wellbeing: Physical activity is a powerful tool for combating stress, anxiety, and depression. Exercise releases endorphins, known as \"feel-good\" hormones, that improve mood and promote better sleep."
        ]
      },
      {
        "type": "p",
        "text": "With a variety of exercises at your disposal, it's important to create a program tailored to your goals and fitness level. Here are some key considerations:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Targeting Different Muscle Groups: A well-rounded exercise routine should target all major muscle groups, including your back, chest, shoulders, core, legs, and arms. This ensures balanced development and prevents muscle imbalances."
        ]
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Cardio Choices: From high-intensity interval training (HIIT) to brisk walking, there's a cardio option for everyone. HIIT offers a time-efficient way to burn calories, while activities like walking provide a gentle but effective way to improve cardiovascular health."
        ]
      },
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Strength Training Options: Explore bodyweight exercises like squats, lunges, and push-ups, or utilize dumbbells, barbells, and resistance machines for targeted muscle building."
        ]
      },
      {
        "type": "p",
        "text": "Remember: Don't be afraid to experiment and find activities you enjoy. Consistency is key, so choose exercises you'll stick with in the long run.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Diet plays a crucial role in supporting your exercise efforts. Here are some basic principles:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Balanced Eating: Consume a variety of nutrient-rich foods from all food groups, including whole grains, fruits, vegetables, lean protein, and healthy fats."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Pre-Workout Fuel: Provide your body with energy for your workout by eating a balanced meal or snack beforehand."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Post-Workout Recovery: Replenish your energy stores and aid muscle repair with a protein-rich meal or snack after exercise."
        ]
      },
      {
        "type": "p",
        "text": "Motivation is key to maintaining an exercise routine. Here are some tips to keep you on track:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Set SMART Goals: Define Specific, Measurable, Achievable, Relevant, and Time-bound goals to stay focused and celebrate your progress."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Find a Workout Buddy: Having a partner can increase accountability and make workouts more enjoyable."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Track Your Progress: Monitor your progress by recording your workouts, weight, or measurements. Seeing improvement can be a powerful motivator."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Reward Yourself: Celebrate milestones and achievements to reinforce positive exercise behaviors."
        ]
      },
      {
        "type": "p",
        "text": "Remember: Exercise is a journey, not a destination. Embrace the process, celebrate small wins, and enjoy the positive changes exercise brings to your body and mind.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Stay tuned for future blog posts where we'll delve deeper into specific exercise types, training techniques, and fitness tips to help you reach your full potential!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "fuel-your-fitness-journey-a-guide-to-nutrition-for-all-fitness-goals",
    "category": "Nutrition",
    "chipColor": "rgb(42, 153, 11)",
    "title": "FUEL YOUR FITNESS JOURNEY: A GUIDE TO NUTRITION FOR ALL FITNESS GOALS",
    "date": "Jun 18, 2024",
    "author": "David",
    "avatar": "/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg",
    "cover": "/images/6w5911MbruGlBZfNprvqg9AvlHc.png",
    "coverWidth": 400,
    "coverHeight": 266,
    "blocks": [
      {
        "type": "h4",
        "text": "FUEL YOUR FITNESS JOURNEY: A GUIDE TO NUTRITION FOR ALL FITNESS GOALS",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Welcome fitness enthusiasts! You've committed to exercise, that's fantastic! But remember, nutrition is the other half of the equation when it comes to achieving your fitness goals. Whether you're aiming to build muscle, shed weight, or simply optimize your health, what you eat plays a crucial role. This blog dives into the fundamentals of sports nutrition, empowering you to make informed choices to fuel your body and maximize your results.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Macronutrients, or macros for short, are the three main categories of nutrients your body needs in relatively large amounts: carbohydrates, protein, and fat. Each plays a vital role in different bodily functions:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Carbohydrates: The primary source of energy for your body and brain. Complex carbs from whole grains, fruits, and vegetables provide sustained energy, while simple carbs like sugary drinks offer a quick but fleeting energy boost."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Protein: The building block of muscle tissue. Protein is essential for muscle repair and growth, crucial for both strength training and recovery. Lean protein sources include chicken, fish, beans, and lentils."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Fats: Don't fear healthy fats! They provide energy, support hormone production, and aid in nutrient absorption. Choose healthy fats like avocado, nuts, seeds, and fatty fish."
        ]
      },
      {
        "type": "p",
        "text": "The ideal macro ratio for you depends on your specific goals:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Weight Loss: Focus on a moderate calorie deficit while prioritizing protein intake to preserve muscle mass. Aim for a higher proportion of complex carbs for sustained energy."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Muscle Building: Increase your overall calorie intake alongside a higher protein intake to support muscle growth. Complex carbs remain important for fueling workouts, while healthy fats provide essential nutrients."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "General Fitness and Health: Maintain a balanced macro ratio with enough protein to support overall health and activity level."
        ]
      },
      {
        "type": "p",
        "text": "While macros provide the bulk of your energy, micronutrients like vitamins and minerals are essential for optimal body function and overall well-being. A balanced diet rich in fruits, vegetables, and whole grains ensures you get the necessary micronutrients your body needs.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Prepping for Peak Performance: Pre- and Post-Workout Nutrition",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Pre-Workout Fuel: Provide your body with readily available energy for your workout with a balanced meal or snack 1-2 hours beforehand. Focus on complex carbs and lean protein."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Post-Workout Recovery: Replenish energy stores and aid muscle repair with a protein-rich meal or snack within 30 minutes after exercise. Include some complex carbs for optimal recovery."
        ]
      },
      {
        "type": "p",
        "text": "Water is essential for all bodily functions, including regulating body temperature and transporting nutrients. Aim to drink plenty of water throughout the day, especially before, during, and after exercise.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember: Don't fall for restrictive fad diets! Focus on a balanced, whole-foods approach to nutrition that provides your body with the nutrients it needs to thrive.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Stay tuned for future blog posts where we'll delve deeper into specific dietary needs, explore delicious and healthy recipes, and provide guidance on navigating common dietary challenges!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "debunking-diet-myths-separating-fact-from-fad-in-fitness-nutrition",
    "category": "Nutrition",
    "chipColor": "rgb(42, 153, 11)",
    "title": "DEBUNKING DIET MYTHS: SEPARATING FACT FROM FAD IN FITNESS NUTRITION",
    "date": "Jun 9, 2024",
    "author": "David",
    "avatar": "/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg",
    "cover": "/images/MAJJrABVBuK6L57DH8MnuIinLZ0.jpg",
    "coverWidth": 400,
    "coverHeight": 225,
    "blocks": [
      {
        "type": "h4",
        "text": "DEBUNKING DIET MYTHS: SEPARATING FACT FROM FAD IN FITNESS NUTRITION",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "The world of fitness nutrition is overflowing with conflicting information. What's a health-conscious individual to do? This blog post cuts through the noise, debunking some of the most common diet myths and providing you with evidence-based advice for optimal fitness nutrition.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Myth #1: Carbs are the Enemy: Carbs aren't inherently bad. Complex carbs like whole grains, fruits, and vegetables provide sustained energy, essential for powering your workouts. Focus on limiting refined carbs like white bread and sugary drinks.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Myth #2: All Fats are Bad: Healthy fats are your friend! They provide satiety, support hormone production, and aid in nutrient absorption. Include healthy fats from sources like avocados, nuts, and olive oil in your diet.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Myth #3: Spot Reduction is Possible: You can't target fat loss to specific areas. Focus on overall calorie control and a balanced diet for healthy weight management. Exercise will help sculpt your entire physique.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Myth #4: Detox Diets are Necessary: Your body has a natural detoxification system – your liver and kidneys! Fad detox diets are often restrictive and can be unhealthy. Focus on consuming a variety of fruits and vegetables to support your body's natural detoxification process.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Myth #5: No Pain, No Gain: While pushing yourself is important, listen to your body. Excessive soreness or pain could indicate injury. Prioritize proper form and recovery for optimal results.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Myth #6: Supplements are a Magic Bullet: Supplements can be beneficial, but they shouldn't replace a healthy diet. Focus on getting your nutrients from whole foods first. Consult a doctor before starting any new supplements.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Focus on building a sustainable, balanced diet that fuels your body and supports your fitness goals. Don't get caught up in restrictive fads or quick fixes. Remember, consistency is key! Here are some helpful tips:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Eat whole, unprocessed foods as much as possible."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Incorporate a variety of fruits, vegetables, and lean protein sources."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Don't skimp on sleep – it's crucial for recovery."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Stay hydrated by drinking plenty of water throughout the day."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Consult a registered dietitian or nutritionist for personalized guidance."
        ]
      },
      {
        "type": "p",
        "text": "By debunking these myths and prioritizing a healthy, balanced approach to nutrition, you can set yourself up for long-term fitness success. So, ditch the fads, embrace real food, and watch your fitness journey flourish!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "shedding-pounds-gaining-life-sustainable-weight-loss-strategies",
    "category": "Weight loss",
    "chipColor": "rgb(227, 103, 14)",
    "title": "SHEDDING POUNDS, GAINING LIFE: SUSTAINABLE WEIGHT LOSS STRATEGIES",
    "date": "Jun 7, 2024",
    "author": "Jessica",
    "avatar": "/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg",
    "cover": "/images/AWGGTz05YKb4zX1Jz2si5MMlXtk.jpg",
    "coverWidth": 400,
    "coverHeight": 269,
    "blocks": [
      {
        "type": "h4",
        "text": "SHEDDING POUNDS, GAINING LIFE: SUSTAINABLE WEIGHT LOSS STRATEGIES",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Let's face it, weight loss is a common fitness goal. But navigating the world of fad diets and unrealistic expectations can be discouraging. This blog post is here to empower you with sustainable weight loss strategies that prioritize your health and well-being over quick fixes.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Weight loss is more than just a number on the scale. It's about cultivating a healthy relationship with food and movement. Focus on building sustainable habits that will benefit you for life, rather than aiming for a crash diet.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Dieting often backfires because it restricts the very fuel your body needs to function. Instead, embrace a balanced approach. Fill your plate with nutrient-rich whole foods like fruits, vegetables, whole grains, and lean proteins. Don't demonize any food group; moderation is key.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Understanding macronutrients (carbs, protein, and fat) can be a game-changer. Each plays a vital role in keeping you energized and feeling satisfied. Explore tracking macros to ensure you're getting the right balance for your body and goals.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Even healthy foods can pack a caloric punch. Practice mindful eating and learn proper portion sizes. Utilize tools like measuring cups and focusing on satiety cues to avoid overeating.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Exercise is a crucial component of weight loss, but it shouldn't feel like a punishment. Find activities you genuinely enjoy, whether it's dancing, swimming, hiking, or team sports. Aim for at least 150 minutes of moderate-intensity exercise per week, with a mix of cardio and strength training.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Having a support system can make a world of difference. Consider working with a registered dietitian or certified personal trainer for personalized guidance. Join a fitness community or find a workout buddy for motivation and accountability.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "When you're sleep-deprived, your body produces more ghrelin (the hunger hormone) and less leptin (the satiety hormone). Aim for 7-8 hours of quality sleep each night to regulate your appetite and support weight loss efforts.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Weight loss is a journey with ups and downs. Don't get discouraged by the scale alone. Celebrate non-scale victories like increased energy levels, improved body composition, and fitting into your favorite clothes again.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Remember, sustainable weight loss is about progress, not perfection. Embrace these strategies, be patient with yourself, and enjoy the journey to a healthier, happier you!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "shedding-pounds-not-sweat-sustainable-weight-loss-strategies-for-fitness-enthusiasts",
    "category": "Weight loss",
    "chipColor": "rgb(227, 103, 14)",
    "title": "SHEDDING POUNDS, NOT SWEAT: SUSTAINABLE WEIGHT LOSS STRATEGIES FOR FITNESS ENTHUSIASTS",
    "date": "Jun 6, 2024",
    "author": "Jessica",
    "avatar": "/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg",
    "cover": "/images/pYNy4cyAldf4iRMS5HCT3byAg.jpg",
    "coverWidth": 400,
    "coverHeight": 250,
    "blocks": [
      {
        "type": "h4",
        "text": "SHEDDING POUNDS, NOT SWEAT: SUSTAINABLE WEIGHT LOSS STRATEGIES FOR FITNESS ENTHUSIASTS",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Let's face it, weight loss can feel like an uphill battle. You hit the gym religiously, push yourself to the limit, but the numbers on the scale just won't budge. Frustration sets in, motivation dwindles, and the cycle repeats. But fear not, fitness warriors! This blog post will equip you with sustainable weight loss strategies that go beyond the treadmill, helping you shed pounds and keep them off for good.",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Abs are truly made in the kitchen, not just the gym. While exercise is crucial, a healthy diet is the cornerstone of sustainable weight loss. Here's how to win the food fight:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Mindful Eating: Focus on the present moment. Savor your food, avoid distractions, and stop eating when comfortably full, not stuffed."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Portion Control: Use smaller plates, measure out servings, and avoid mindlessly snacking."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Fueling Your Body, Not Depriving It: Don't demonize food groups. Focus on a balanced diet rich in whole foods, whole grains, lean protein, and healthy fats."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Planning and Prep: Planning meals and snacks in advance reduces the risk of unhealthy choices when hunger strikes. Prep healthy snacks for grab-and-go convenience."
        ]
      },
      {
        "type": "p",
        "text": "Exercise plays a vital role in weight loss and overall health. However, quality trumps quantity. Here's how to optimize your workouts:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Strength Training is Your Ally: Building muscle mass increases your metabolism, helping you burn more calories even at rest."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "HIIT it Hard: High-Intensity Interval Training (HIIT) burns more calories in a shorter time and keeps your metabolism elevated post-workout."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Find Activities You Enjoy: Consistency is key. Choose activities you genuinely enjoy to make exercise a sustainable habit."
        ]
      },
      {
        "type": "p",
        "text": "Weight loss is a holistic approach. Here are some lifestyle tweaks to support your weight loss journey:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Prioritize Sleep: Aim for 7-8 hours of quality sleep each night. Sleep deprivation disrupts hormones that regulate appetite and metabolism."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Stress Less, Slim Down: Chronic stress can lead to weight gain. Manage stress through relaxation techniques like yoga, meditation, or deep breathing."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Stay Hydrated: Water keeps you feeling full and flushes out toxins. Aim to drink plenty of water throughout the day."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Community is Key: Surround yourself with supportive friends and family who understand your goals. Consider joining a weight loss support group for motivation and accountability."
        ]
      },
      {
        "type": "p",
        "text": "Remember, weight loss is a journey, not a destination. Be patient, celebrate non-scale victories like increased energy and improved strength, and most importantly, be kind to yourself. With a sustainable approach that combines a healthy diet, smart exercise, and a holistic lifestyle, you'll be well on your way to achieving your weight loss goals and feeling your absolute best!",
        "isDisplay": false
      }
    ]
  },
  {
    "slug": "office-oasis-exercise-hacks-for-the-busy-professional",
    "category": "Excersice",
    "chipColor": "rgb(224, 45, 45)",
    "title": "OFFICE OASIS: EXERCISE HACKS FOR THE BUSY PROFESSIONAL",
    "date": "Jun 1, 2024",
    "author": "Benjamin",
    "avatar": "/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg",
    "cover": "/images/QJslvazOYc6m0d8VyUqY7x9XOk.jpg",
    "coverWidth": 400,
    "coverHeight": 291,
    "blocks": [
      {
        "type": "h4",
        "text": "OFFICE OASIS: EXERCISE HACKS FOR THE BUSY PROFESSIONAL",
        "isDisplay": true
      },
      {
        "type": "p",
        "text": "Sitting at a desk all day can wreak havoc on your body and mind. Back pain, fatigue, and decreased focus are all common woes of the office worker. But fear not, busy bees! Here are some exercise hacks you can incorporate into your workday to boost your energy, improve posture, and stay sharp throughout the day:",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "Forget the all-or-nothing approach. Short bursts of movement throughout the day are surprisingly effective. Set a timer for every 30 minutes and use that time for:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Desk Stretches: Combat tight muscles with simple stretches for your neck, shoulders, and back. Reach overhead, roll your shoulders, and gently twist your torso."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Walking Meetings: Ditch the conference room! Take walking meetings whenever possible. Fresh air and a change of scenery can spark creativity and boost productivity."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "The Stairwell Challenge: Skip the elevator and take the stairs whenever possible. It's a quick and efficient way to get your heart rate up and improve cardiovascular health."
        ]
      },
      {
        "type": "p",
        "text": "Make small adjustments to your workspace for a more active workday:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Standing Desk: Invest in a standing desk (or improvise with a stack of books) to alternate between sitting and standing throughout the day. This improves posture and circulation."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Active Seating: Consider an exercise ball or ergonomic chair that encourages core engagement and better posture."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Desk Treadmill: For the ultimate multitasker, a desk treadmill allows you to walk or jog while you work on emails or phone calls."
        ]
      },
      {
        "type": "p",
        "text": "The afternoon slump is real. Combat it with a post-lunch energy boost:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Office Yoga: Take a 10-minute yoga break to stretch, de-stress, and improve focus. Online tutorials or yoga apps offer plenty of beginner-friendly routines."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Group Fitness Classes: Many gyms or studios offer lunchtime fitness classes. Squeeze in a quick HIIT workout or a Zumba session for a guaranteed energy boost."
        ]
      },
      {
        "type": "p",
        "text": "Embrace Technology:",
        "isDisplay": false
      },
      {
        "type": "p",
        "text": "There's an app for everything, including fitness! Utilize these handy tools:",
        "isDisplay": false
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Fitness Trackers: Track your steps, monitor your heart rate, and set activity goals with a fitness tracker."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Workout Apps: Find a variety of workout routines at your fingertips with apps that cater to all fitness levels and interests."
        ]
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "Online Workouts: Free or subscription-based online workout platforms offer a plethora of exercise videos you can do at your desk or in a private corner of the office."
        ]
      },
      {
        "type": "p",
        "text": "Remember, even small changes can make a big difference. By incorporating these exercise hacks into your workday, you'll feel more energized, focused, and ready to tackle any challenge that comes your way!",
        "isDisplay": false
      }
    ]
  }
];

export function getBlogBySlug(slug: string): BlogPostData | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedBlogs(post: BlogPostData, limit = 3): BlogPostData[] {
  return BLOG_POSTS.filter(
    (p) => p.category === post.category && p.slug !== post.slug
  ).slice(0, limit);
}
