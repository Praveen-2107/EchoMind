import { EmotionType } from '../store/useAppStore';

// Emotion detection from text (simulated AI)
export function detectEmotion(text: string): {
    emotion: EmotionType;
    confidence: number;
    moodScore: number;
} {
    const lowerText = text.toLowerCase();

    // Keywords for each emotion
    const emotionKeywords = {
        happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'love', 'blessed', 'grateful', 'cheerful'],
        sad: ['sad', 'depressed', 'down', 'unhappy', 'miserable', 'crying', 'tears', 'heartbroken', 'grief'],
        calm: ['calm', 'peaceful', 'relaxed', 'serene', 'tranquil', 'content', 'balanced', 'centered'],
        angry: ['angry', 'mad', 'furious', 'rage', 'annoyed', 'frustrated', 'irritated', 'pissed'],
        anxious: ['anxious', 'worried', 'nervous', 'stressed', 'overwhelmed', 'panic', 'fear', 'scared', 'tense'],
        lonely: ['lonely', 'alone', 'isolated', 'abandoned', 'empty', 'disconnected', 'solitary'],
        hopeful: ['hopeful', 'optimistic', 'positive', 'better', 'improving', 'looking forward', 'bright'],
        mixed: ['but', 'however', 'although', 'mixed', 'confused', 'conflicted', 'uncertain'],
    };

    const scores: Record<EmotionType, number> = {
        happy: 0,
        sad: 0,
        calm: 0,
        angry: 0,
        anxious: 0,
        lonely: 0,
        hopeful: 0,
        mixed: 0,
    };

    // Count keyword matches
    Object.entries(emotionKeywords).forEach(([emotion, keywords]) => {
        keywords.forEach(keyword => {
            if (lowerText.includes(keyword)) {
                scores[emotion as EmotionType] += 1;
            }
        });
    });

    // Find dominant emotion
    let maxEmotion: EmotionType = 'calm';
    let maxScore = 0;
    let totalScore = 0;

    Object.entries(scores).forEach(([emotion, score]) => {
        totalScore += score;
        if (score > maxScore) {
            maxScore = score;
            maxEmotion = emotion as EmotionType;
        }
    });

    // If multiple emotions detected, mark as mixed
    const emotionsDetected = Object.values(scores).filter(s => s > 0).length;
    if (emotionsDetected >= 3) {
        maxEmotion = 'mixed';
    }

    // Calculate confidence and mood score
    const confidence = totalScore > 0 ? Math.min((maxScore / totalScore) * 100, 95) : 50;
    const moodScore = calculateMoodScore(maxEmotion, text.length);

    return {
        emotion: maxEmotion,
        confidence,
        moodScore,
    };
}

function calculateMoodScore(emotion: EmotionType, textLength: number): number {
    const baseScores: Record<EmotionType, number> = {
        happy: 8.5,
        hopeful: 7.5,
        calm: 7.0,
        mixed: 5.5,
        lonely: 4.5,
        anxious: 4.0,
        sad: 3.5,
        angry: 3.0,
    };

    let score = baseScores[emotion];

    // Adjust based on text length (more text = more processing = slight variation)
    const lengthFactor = Math.min(textLength / 500, 1) * 0.5;
    score += (Math.random() - 0.5) * lengthFactor;

    return Math.max(1, Math.min(10, Number(score.toFixed(1))));
}

// Generate AI reflection
export function generateReflection(text: string, emotion: EmotionType): string {
    const reflections: Record<EmotionType, string[]> = {
        happy: [
            "It's beautiful to see you embracing this positive energy. These moments of joy are precious - they remind us of what truly matters in life.",
            "Your happiness radiates through your words. Remember to savor these feelings and let them fuel your journey forward.",
            "What a wonderful state of mind! This joy you're experiencing is a testament to your resilience and positive outlook.",
        ],
        sad: [
            "I hear the weight in your words, and it's okay to feel this way. Sadness is part of being human, and acknowledging it is the first step toward healing.",
            "These difficult emotions you're experiencing are valid. Remember that this feeling is temporary, and brighter days are ahead.",
            "It takes courage to sit with sadness. Be gentle with yourself during this time, and know that it's okay to not be okay.",
        ],
        calm: [
            "There's a beautiful serenity in your words. This peaceful state you've cultivated is a gift - hold onto it and let it ground you.",
            "Your sense of calm is inspiring. In our chaotic world, finding this inner peace is a true achievement.",
            "This tranquility you're experiencing is your mind's way of finding balance. Cherish these moments of stillness.",
        ],
        angry: [
            "I can feel the intensity of your emotions. Anger often masks deeper feelings - perhaps hurt, frustration, or disappointment. It's valid to feel this way.",
            "Your anger is telling you something important. Once the intensity passes, there might be valuable insights waiting to be discovered.",
            "Strong emotions like these demand to be felt. Channel this energy constructively, and remember that it's okay to set boundaries.",
        ],
        anxious: [
            "I sense the worry in your thoughts. Anxiety can feel overwhelming, but remember: you've overcome challenges before, and you will again.",
            "These anxious feelings are your mind trying to protect you. Take a deep breath - you're stronger than you know.",
            "Anxiety often amplifies our fears beyond reality. Ground yourself in the present moment, one breath at a time.",
        ],
        lonely: [
            "Loneliness can feel heavy, but you're not alone in feeling alone. This is a shared human experience, and connection is always possible.",
            "I hear your need for connection. Remember that reaching out, even in small ways, can help bridge this gap you're feeling.",
            "These feelings of isolation are difficult, but they're also temporary. You deserve meaningful connections, and they will come.",
        ],
        hopeful: [
            "Your optimism is a powerful force. This hope you're carrying will light your path forward, even through uncertain times.",
            "There's strength in your hopefulness. Keep nurturing this positive outlook - it's a gift that will serve you well.",
            "Hope is the bridge between where you are and where you want to be. Your positive mindset is already creating change.",
        ],
        mixed: [
            "Life rarely fits into neat categories, and your complex emotions reflect that reality. It's okay to feel multiple things at once.",
            "These layered feelings you're experiencing show emotional depth and self-awareness. Embrace the complexity.",
            "Conflicting emotions are a sign of growth and transition. You're processing something important - give yourself time.",
        ],
    };

    const options = reflections[emotion];
    return options[Math.floor(Math.random() * options.length)];
}

// Generate music mood recommendation
export function getMusicMood(emotion: EmotionType): {
    mood: string;
    description: string;
    playlists: string[];
} {
    const musicMoods: Record<EmotionType, { mood: string; description: string; playlists: string[] }> = {
        happy: {
            mood: 'Uplifting & Energetic',
            description: 'Celebrate your joy with upbeat, feel-good tracks',
            playlists: ['Feel Good Vibes', 'Happy Hits', 'Mood Booster', 'Sunshine Pop'],
        },
        sad: {
            mood: 'Healing & Reflective',
            description: 'Let the music hold space for your emotions',
            playlists: ['Sad Songs', 'Melancholic Moments', 'Healing Sounds', 'Rainy Day'],
        },
        calm: {
            mood: 'Peaceful & Ambient',
            description: 'Maintain your tranquility with soothing sounds',
            playlists: ['Peaceful Piano', 'Ambient Chill', 'Deep Focus', 'Calm Vibes'],
        },
        angry: {
            mood: 'Release & Cathartic',
            description: 'Channel your intensity through powerful music',
            playlists: ['Rage Release', 'Intense Energy', 'Rock Anthems', 'Power Workout'],
        },
        anxious: {
            mood: 'Grounding & Soothing',
            description: 'Find your center with calming, reassuring tracks',
            playlists: ['Anxiety Relief', 'Breathe', 'Stress Relief', 'Gentle Acoustic'],
        },
        lonely: {
            mood: 'Companion & Comfort',
            description: 'You are not alone - these songs understand',
            playlists: ['Late Night Thoughts', 'Solitude', 'Indie Feels', 'Emotional Ballads'],
        },
        hopeful: {
            mood: 'Inspiring & Uplifting',
            description: 'Fuel your optimism with motivating melodies',
            playlists: ['Hope & Inspiration', 'New Beginnings', 'Motivational Mix', 'Rise Up'],
        },
        mixed: {
            mood: 'Eclectic & Diverse',
            description: 'A varied mix for your complex emotional landscape',
            playlists: ['Mixed Emotions', 'Life Soundtrack', 'Mood Swings', 'Emotional Journey'],
        },
    };

    return musicMoods[emotion];
}

// Generate journal prompt
export function getJournalPrompt(emotion: EmotionType): string {
    const prompts: Record<EmotionType, string[]> = {
        happy: [
            "What specific moment today made you smile the most?",
            "Who or what are you most grateful for right now?",
            "How can you share this positive energy with others?",
        ],
        sad: [
            "What would you tell a friend who was feeling this way?",
            "What small thing could bring you a moment of comfort right now?",
            "What are you learning about yourself through this experience?",
        ],
        calm: [
            "What helped you find this sense of peace?",
            "How can you protect and maintain this calm in your daily life?",
            "What does inner peace mean to you?",
        ],
        angry: [
            "What boundary was crossed that triggered this anger?",
            "What do you need to feel heard and validated?",
            "How can you express this energy in a healthy way?",
        ],
        anxious: [
            "What specific worry is taking up the most space in your mind?",
            "What's one thing you can control in this situation?",
            "What would help you feel safer or more grounded right now?",
        ],
        lonely: [
            "What kind of connection are you craving most?",
            "When did you last feel truly connected to someone?",
            "What's one small step you could take toward connection?",
        ],
        hopeful: [
            "What are you most looking forward to?",
            "What signs of positive change have you noticed?",
            "How can you nurture and protect this hope?",
        ],
        mixed: [
            "What are the different emotions you're experiencing right now?",
            "Is there a pattern or story connecting these feelings?",
            "What do you need most in this moment of complexity?",
        ],
    };

    const options = prompts[emotion];
    return options[Math.floor(Math.random() * options.length)];
}

// Generate suggested action
export function getSuggestedAction(emotion: EmotionType): string {
    const actions: Record<EmotionType, string[]> = {
        happy: ['Share your joy with someone you love', 'Capture this moment in a photo or note', 'Do something creative'],
        sad: ['Take a gentle walk in nature', 'Reach out to a trusted friend', 'Practice self-compassion'],
        calm: ['Meditate for 10 minutes', 'Journal your thoughts', 'Enjoy a mindful cup of tea'],
        angry: ['Physical exercise or movement', 'Write an unsent letter', 'Practice deep breathing'],
        anxious: ['Try box breathing (4-4-4-4)', 'Ground yourself with 5-4-3-2-1 technique', 'Limit caffeine and news'],
        lonely: ['Send a message to an old friend', 'Join an online community', 'Volunteer or help others'],
        hopeful: ['Set a small goal for tomorrow', 'Create a vision board', 'Share your optimism with others'],
        mixed: ['Free-write for 15 minutes', 'Talk to someone you trust', 'Allow yourself to feel without judgment'],
    };

    const options = actions[emotion];
    return options[Math.floor(Math.random() * options.length)];
}

// Generate weekly summary
export function generateWeeklySummary(entries: any[]): string {
    if (entries.length === 0) {
        return "Start journaling to see your weekly insights!";
    }

    const emotionCounts: Record<string, number> = {};
    let totalMood = 0;

    entries.forEach(entry => {
        emotionCounts[entry.detectedEmotion] = (emotionCounts[entry.detectedEmotion] || 0) + 1;
        totalMood += entry.moodScore;
    });

    const avgMood = (totalMood / entries.length).toFixed(1);
    const dominantEmotion = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0][0];

    const summaries = [
        `This week, you journaled ${entries.length} times. Your emotional landscape was primarily ${dominantEmotion}, with an average mood score of ${avgMood}/10. You're showing up for yourself, and that's powerful.`,
        `Over the past week, ${dominantEmotion} was your most frequent emotion across ${entries.length} entries. Your average mood was ${avgMood}/10. Remember, every emotion has wisdom to offer.`,
        `You've been feeling mostly ${dominantEmotion} this week (${entries.length} entries, ${avgMood}/10 average mood). Your commitment to self-reflection is creating positive change.`,
    ];

    return summaries[Math.floor(Math.random() * summaries.length)];
}
