
// Mock data for subjects based on themes
const THEME_SUBJECTS = {
  Animals: ['lion', 'elephant', 'giraffe', 'puppy', 'kitten', 'butterfly', 'owl', 'fox', 'wolf', 'horse', 'dolphin', 'turtle', 'rabbit', 'deer', 'bear', 'eagle', 'tiger', 'penguin', 'koala', 'panda', 'leopard', 'sloth', 'hedgehog', 'squirrel', 'raccoon', 'flamingo', 'parrot', 'peacock', 'swan', 'whale'],
  Mandala: ['floral mandala', 'geometric mandala', 'star mandala', 'heart mandala', 'animal mandala', 'nature mandala', 'sun mandala', 'moon mandala', 'abstract mandala', 'symmetrical mandala', 'lotus mandala', 'rose mandala', 'tree of life mandala', 'butterfly mandala', 'dreamcatcher mandala', 'feather mandala', 'crystal mandala', 'snowflake mandala', 'ocean mandala', 'fire mandala'],
  Nature: ['forest landscape', 'mountain range', 'tropical beach', 'garden flowers', 'blooming rose', 'majestic oak tree', 'running river', 'waterfall', 'desert cactus', 'rainforest jungle', 'autumn leaves', 'spring meadow', 'snowy pine forest', 'sunset horizon', 'botanical leaves', 'wild mushrooms', 'bamboo forest', 'cherry blossoms', 'sunflower field', 'starry night sky'],
  Quotes: ['inspirational quote', 'motivational text', 'positive affirmation', 'funny saying', 'life quote', 'love quote', 'friendship quote', 'success quote', 'happiness quote', 'gratitude quote', 'mindfulness quote', 'dream big quote', 'believe in yourself quote', 'good vibes only quote', 'stay wild quote', 'be happy quote', 'keep going quote', 'never give up quote', 'you are enough quote', 'peace and love quote'],
  Fantasy: ['dragon', 'unicorn', 'mermaid', 'fairy', 'wizard', 'castle', 'phoenix', 'griffin', 'elf', 'dwarf', 'magic potion', 'crystal ball', 'flying carpet', 'enchanted forest', 'magic wand', 'pegasus', 'centaur', 'goblins', 'troll', 'mystical tree'],
  // Fallback for other themes
  General: ['pattern', 'abstract design', 'geometric shape', 'floral arrangement', 'landscape', 'object', 'symbol', 'decoration', 'ornament', 'texture']
};

export function generateKDPContent(inputs) {
  const { bookType, audience, theme, size, pages, style } = inputs;
  
  // 1. Generate Title
  const adjectives = ['Beautiful', 'Relaxing', 'Inspiring', 'Creative', 'Amazing', 'Wonderful', 'Unique', 'Calming', 'Fun', 'Magical'];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const title = `${adj} ${theme} ${bookType} for ${audience}`;
  
  // 2. Generate Subtitle
  const subtitle = `A ${style} ${pages}-Page ${theme} ${bookType} Collection for ${audience} - ${size}`;

  // 3. Generate Description (SEO Optimized)
  const description = `
# ${title}

**Unleash your creativity with this ${style.toLowerCase()} ${theme.toLowerCase()} ${bookType.toLowerCase()}!**

Designed specifically for **${audience}**, this book features **${pages} unique pages** filled with **${style}** illustrations of **${theme}**. Whether you're looking to relax, relieve stress, or just have fun, this collection is perfect for you.

## Key Features:
*   **${pages} High-Quality Pages**: Enjoy a wide variety of ${theme.toLowerCase()} designs.
*   **${size} Format**: Perfect size for ${bookType.toLowerCase()}s, providing ample space for creativity.
*   **${style} Style**: ${style === 'Simple' ? 'Easy to color designs perfect for beginners.' : 'Intricate designs for hours of relaxation.'}
*   **Single-Sided Pages**: Prevent bleed-through (if using markers, please place a protective sheet behind the page).
*   **Suitable for All Skill Levels**: Great for ${audience} of all ages and abilities.

**Get your copy today and start your coloring journey!**
  `.trim();

  // 4. Generate Image Prompts
  const subjects = THEME_SUBJECTS[theme] || THEME_SUBJECTS['General'];
  const generatedPrompts = [];
  const numPages = parseInt(pages, 10) || 30;

  for (let i = 0; i < numPages; i++) {
    const subject = subjects[i % subjects.length];
    // Vary the subject slightly if we run out of unique subjects to avoid exact duplicates
    const subjectVaried = (i >= subjects.length) ? `${subject} variation ${Math.floor(i / subjects.length) + 1}` : subject;
    
    // Structure: "Create a [style] black and white coloring book illustration of [subject], clean line art, thick outlines, no shading, no grayscale, white background, printable, 300 DPI, KDP interior size [selected size], no text, no watermark."
    const prompt = `Create a ${style.toLowerCase()} black and white coloring book illustration of ${subjectVaried}, clean line art, thick outlines, no shading, no grayscale, white background, printable, 300 DPI, centered composition, safe margins, KDP interior size ${size}, no text, no watermark.`;
    generatedPrompts.push(prompt);
  }

  // 5. Publishing Tips
  const tips = `
### Publishing Tips for KDP
1.  **Cover Design**: Ensure your cover is eye-catching and relevant to the "${theme}" theme. Use bright colors and clear text.
2.  **Keywords**: Use relevant keywords in your KDP backend keywords section. Suggestions: "${theme} ${bookType}", "${audience} coloring book", "${style} art", "stress relief", "relaxation".
3.  **Category**: Choose the correct category on Amazon. Usually "Books > Arts & Photography > Drawing > Coloring Books for ${audience === 'Kids' ? 'Children' : 'Grown-Ups'}".
4.  **Price**: Research similar books in the ${theme} niche. Competitive pricing for ${pages} pages is usually between $4.99 and $8.99.
5.  **Quality Check**: Before uploading, print a few test pages to ensure the lines are not too thin and the margins are correct for the ${size} size.
  `.trim();

  return {
    title,
    subtitle,
    description,
    prompts: generatedPrompts,
    tips
  };
}
