import { JournalEntry, EmotionType, WeeklyReport } from '../store/useAppStore';

// Generate demo journal entries
export function generateDemoEntries(): JournalEntry[] {
    const demoTexts = [
        {
            text: "Today was amazing! I finally finished that project I've been working on for months. Feeling so accomplished and proud of myself. The team loved it!",
            emotion: 'happy' as EmotionType,
            moodScore: 9.2,
        },
        {
            text: "Feeling really overwhelmed with everything going on. Work deadlines, family stress, and I can't seem to catch a break. My mind won't stop racing.",
            emotion: 'anxious' as EmotionType,
            moodScore: 3.8,
        },
        {
            text: "Had a peaceful morning meditation session. Watched the sunrise with my coffee. These quiet moments are becoming my favorite part of the day.",
            emotion: 'calm' as EmotionType,
            moodScore: 7.5,
        },
        {
            text: "Missing my friends so much. Everyone's so busy and we haven't hung out in weeks. Spent the evening alone again. Feeling disconnected.",
            emotion: 'lonely' as EmotionType,
            moodScore: 4.2,
        },
        {
            text: "I'm tired of being ignored. Set clear boundaries today and stood up for myself. It felt scary but necessary. Still processing how I feel about it.",
            emotion: 'mixed' as EmotionType,
            moodScore: 5.5,
        },
        {
            text: "Started therapy today and it felt like a weight lifted. For the first time in a while, I feel hopeful about the future. Things can get better.",
            emotion: 'hopeful' as EmotionType,
            moodScore: 7.8,
        },
        {
            text: "Everything feels heavy today. Can't shake this sadness. Sometimes I wonder if things will ever feel light again.",
            emotion: 'sad' as EmotionType,
            moodScore: 3.2,
        },
    ];

    return demoTexts.map((item, index) => ({
        id: `demo-${index + 1}`,
        userId: 'demo-user',
        text: item.text,
        detectedEmotion: item.emotion,
        moodScore: item.moodScore,
        reflection: getReflectionForEmotion(item.emotion),
        musicMood: getMusicMoodForEmotion(item.emotion),
        date: new Date(Date.now() - (6 - index) * 24 * 60 * 60 * 1000), // Last 7 days
    }));
}

function getReflectionForEmotion(emotion: EmotionType): string {
    const reflections: Record<EmotionType, string> = {
        happy: "Your happiness radiates through your words. Remember to savor these feelings and let them fuel your journey forward.",
        anxious: "I sense the worry in your thoughts. Anxiety can feel overwhelming, but remember: you've overcome challenges before, and you will again.",
        calm: "There's a beautiful serenity in your words. This peaceful state you've cultivated is a gift - hold onto it and let it ground you.",
        lonely: "Loneliness can feel heavy, but you're not alone in feeling alone. This is a shared human experience, and connection is always possible.",
        mixed: "Life rarely fits into neat categories, and your complex emotions reflect that reality. It's okay to feel multiple things at once.",
        hopeful: "Your optimism is a powerful force. This hope you're carrying will light your path forward, even through uncertain times.",
        sad: "I hear the weight in your words, and it's okay to feel this way. Sadness is part of being human, and acknowledging it is the first step toward healing.",
        angry: "I can feel the intensity of your emotions. Anger often masks deeper feelings - perhaps hurt, frustration, or disappointment. It's valid to feel this way.",
    };
    return reflections[emotion];
}

function getMusicMoodForEmotion(emotion: EmotionType): string {
    const moods: Record<EmotionType, string> = {
        happy: 'Uplifting & Energetic',
        anxious: 'Grounding & Soothing',
        calm: 'Peaceful & Ambient',
        lonely: 'Companion & Comfort',
        mixed: 'Eclectic & Diverse',
        hopeful: 'Inspiring & Uplifting',
        sad: 'Healing & Reflective',
        angry: 'Release & Cathartic',
    };
    return moods[emotion];
}

// Get emotion color
export function getEmotionColor(emotion: EmotionType): string {
    const colors: Record<EmotionType, string> = {
        happy: '#FBBF24',
        sad: '#3B82F6',
        calm: '#10B981',
        angry: '#EF4444',
        anxious: '#A855F7',
        lonely: '#6366F1',
        hopeful: '#F59E0B',
        mixed: '#8B5CF6',
    };
    return colors[emotion];
}

// Get emotion gradient
export function getEmotionGradient(emotion: EmotionType): string {
    const gradients: Record<EmotionType, string> = {
        happy: 'linear-gradient(135deg, #FBBF24, #F59E0B)',
        sad: 'linear-gradient(135deg, #3B82F6, #2563EB)',
        calm: 'linear-gradient(135deg, #10B981, #059669)',
        angry: 'linear-gradient(135deg, #EF4444, #DC2626)',
        anxious: 'linear-gradient(135deg, #A855F7, #9333EA)',
        lonely: 'linear-gradient(135deg, #6366F1, #4F46E5)',
        hopeful: 'linear-gradient(135deg, #F59E0B, #D97706)',
        mixed: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
    };
    return gradients[emotion];
}

// Format date
export function formatDate(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;

    return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

// Format time
export function formatTime(date: Date): string {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
}

// Calculate emotion distribution
export function calculateEmotionDistribution(entries: JournalEntry[]): Record<EmotionType, number> {
    const distribution: Record<EmotionType, number> = {
        happy: 0,
        sad: 0,
        calm: 0,
        angry: 0,
        anxious: 0,
        lonely: 0,
        hopeful: 0,
        mixed: 0,
    };

    entries.forEach(entry => {
        distribution[entry.detectedEmotion]++;
    });

    return distribution;
}

// Calculate streak
export function calculateStreak(entries: JournalEntry[]): number {
    if (entries.length === 0) return 0;

    const sortedEntries = [...entries].sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (const entry of sortedEntries) {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);

        const diffDays = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === streak) {
            streak++;
        } else if (diffDays > streak) {
            break;
        }
    }

    return streak;
}

// Generate demo weekly report
export function generateDemoWeeklyReport(entries: JournalEntry[]): WeeklyReport {
    const distribution = calculateEmotionDistribution(entries);
    const dominantEmotion = (Object.entries(distribution).sort((a, b) => b[1] - a[1])[0][0] as EmotionType) || 'calm';
    const avgMoodScore = entries.reduce((sum, e) => sum + e.moodScore, 0) / entries.length || 5;

    return {
        userId: 'demo-user',
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        endDate: new Date(),
        summary: `This week, you journaled ${entries.length} times. Your emotional landscape was primarily ${dominantEmotion}, with an average mood score of ${avgMoodScore.toFixed(1)}/10. You're showing up for yourself, and that's powerful.`,
        stats: {
            dominantEmotion,
            averageMoodScore: Number(avgMoodScore.toFixed(1)),
            totalEntries: entries.length,
            emotionDistribution: distribution,
            streak: calculateStreak(entries),
        },
    };
}

// Get emotion emoji
export function getEmotionEmoji(emotion: EmotionType): string {
    const emojis: Record<EmotionType, string> = {
        happy: '😊',
        sad: '😢',
        calm: '😌',
        angry: '😠',
        anxious: '😰',
        lonely: '😔',
        hopeful: '🌟',
        mixed: '🎭',
    };
    return emojis[emotion];
}
