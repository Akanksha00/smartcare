import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const HealthBlog = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const articles = [
    {
      id: 1,
      title: '10 Tips for a Heart-Healthy Lifestyle',
      category: 'wellness',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-20',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800',
      excerpt: 'Discover simple yet effective ways to keep your heart healthy and reduce the risk of cardiovascular diseases.',
      content: `Cardiovascular health is crucial for overall well-being. Here are 10 tips to maintain a healthy heart:

1. **Exercise Regularly**: Aim for at least 150 minutes of moderate exercise per week.

2. **Eat a Balanced Diet**: Include plenty of fruits, vegetables, whole grains, and lean proteins.

3. **Manage Stress**: Practice relaxation techniques like meditation or deep breathing.

4. **Get Enough Sleep**: Aim for 7-9 hours of quality sleep each night.

5. **Quit Smoking**: Smoking is a major risk factor for heart disease.

6. **Limit Alcohol**: Moderate alcohol consumption to reduce heart risks.

7. **Maintain Healthy Weight**: Extra weight puts strain on your heart.

8. **Monitor Blood Pressure**: Regular check-ups help detect issues early.

9. **Stay Hydrated**: Drink plenty of water throughout the day.

10. **Regular Check-ups**: Visit your doctor for routine heart health screenings.`
    },
    {
      id: 2,
      title: 'Understanding Nutrition: A Beginner\'s Guide',
      category: 'nutrition',
      author: 'Dr. Michael Chen',
      date: '2024-01-18',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800',
      excerpt: 'Learn the basics of nutrition and how to make informed food choices for better health.',
      content: `Nutrition is the foundation of good health. Understanding the basics can help you make better food choices:

**Macronutrients:**
- **Carbohydrates**: Your body's main energy source. Choose complex carbs like whole grains.
- **Proteins**: Essential for building and repairing tissues. Include lean meats, fish, beans, and nuts.
- **Fats**: Necessary for hormone production and nutrient absorption. Focus on healthy fats like avocados and olive oil.

**Micronutrients:**
- **Vitamins**: Support various bodily functions. Eat a variety of colorful fruits and vegetables.
- **Minerals**: Important for bone health, nerve function, and more. Include dairy, leafy greens, and nuts.

**Tips for Better Nutrition:**
1. Eat a variety of foods
2. Control portion sizes
3. Limit processed foods
4. Stay hydrated
5. Plan your meals ahead`
    },
    {
      id: 3,
      title: 'Mental Health: Breaking the Stigma',
      category: 'mentalHealth',
      author: 'Dr. Emily Williams',
      date: '2024-01-15',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=800',
      excerpt: 'Why mental health matters and how we can create a more supportive society for everyone.',
      content: `Mental health is just as important as physical health, yet stigma often prevents people from seeking help.

**Why Mental Health Matters:**
- Affects how we think, feel, and act
- Influences how we handle stress and make choices
- Impacts our relationships and daily life

**Common Mental Health Conditions:**
- Anxiety disorders
- Depression
- Bipolar disorder
- PTSD
- Eating disorders

**How to Support Mental Health:**
1. **Talk Openly**: Discuss mental health without judgment
2. **Listen Actively**: Be there for friends and family
3. **Seek Help**: Professional help is available and effective
4. **Practice Self-Care**: Prioritize activities that promote well-being
5. **Educate Yourself**: Learn about mental health conditions

**Resources:**
- Hotlines and crisis services
- Support groups
- Online therapy platforms
- Community mental health centers

Remember: Seeking help is a sign of strength, not weakness.`
    },
    {
      id: 4,
      title: 'Home Workouts: No Equipment Needed',
      category: 'fitness',
      author: 'Fitness Coach Alex',
      date: '2024-01-12',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
      excerpt: 'Stay fit at home with these effective exercises that require no equipment.',
      content: `You don't need a gym membership to stay fit. Here are effective home workouts:

**Warm-up (5 minutes):**
- Jumping jacks: 30 seconds
- High knees: 30 seconds
- Arm circles: 30 seconds each direction
- Bodyweight squats: 15 reps

**Full Body Workout:**

**Push-ups:** 3 sets of 10-15 reps
- Target: Chest, shoulders, triceps
- Modification: Do on knees or against a wall

**Squats:** 3 sets of 15-20 reps
- Target: Legs, glutes
- Keep back straight and knees behind toes

**Lunges:** 3 sets of 12 reps per leg
- Target: Legs, glutes
- Step forward and lower hips

**Plank:** 3 sets of 30-60 seconds
- Target: Core
- Keep body in straight line

**Burpees:** 3 sets of 8-12 reps
- Target: Full body
- Combine squat, push-up, and jump

**Cool-down (5 minutes):**
- Stretching: Hold each stretch 30 seconds
- Deep breathing: Focus on relaxing

**Tips:**
- Stay consistent
- Progress gradually
- Listen to your body
- Stay hydrated`
    },
    {
      id: 5,
      title: 'The Importance of Sleep for Health',
      category: 'wellness',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-10',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1521842909392-3b3b4d4f9ee1?w=800',
      excerpt: 'Learn why quality sleep is essential for your physical and mental well-being.',
      content: `Sleep is often overlooked but is crucial for overall health and well-being.

**Why Sleep Matters:**
- **Physical Recovery**: Repairs tissues and builds muscle
- **Mental Health**: Regulates mood and reduces stress
- **Cognitive Function**: Improves memory and concentration
- **Immune System**: Strengthens body's defense mechanisms

**Recommended Sleep Duration:**
- Adults: 7-9 hours
- Teenagers: 8-10 hours
- Children: 9-11 hours

**Tips for Better Sleep:**
1. **Consistent Schedule**: Go to bed and wake up at the same time daily
2. **Comfortable Environment**: Keep bedroom dark, cool, and quiet
3. **Limit Screens**: Avoid electronics 1 hour before bed
4. **Avoid Caffeine**: Stop caffeine intake 6 hours before bedtime
5. **Regular Exercise**: Physical activity promotes better sleep
6. **Wind Down Routine**: Read, meditate, or take a warm bath

**Common Sleep Disorders:**
- Insomnia
- Sleep apnea
- Restless leg syndrome
- Narcolepsy

If you consistently have trouble sleeping, consult a healthcare professional.`
    },
    {
      id: 6,
      title: 'Managing Stress in Daily Life',
      category: 'mentalHealth',
      author: 'Dr. Emily Williams',
      date: '2024-01-08',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800',
      excerpt: 'Practical strategies to handle stress and maintain balance in your everyday life.',
      content: `Stress is a natural part of life, but chronic stress can harm your health. Here's how to manage it:

**Identify Stress Sources:**
- Work pressure
- Financial concerns
- Relationship issues
- Health problems
- Major life changes

**Stress Management Techniques:**

**1. Deep Breathing:**
- Practice 4-7-8 breathing: Inhale for 4, hold for 7, exhale for 8
- Do this for 5 minutes daily

**2. Progressive Muscle Relaxation:**
- Tense and relax each muscle group
- Start from toes and work up to head

**3. Mindfulness Meditation:**
- Focus on present moment
- Practice for 10-15 minutes daily

**4. Physical Activity:**
- Exercise releases endorphins
- Even a 10-minute walk helps

**5. Time Management:**
- Prioritize tasks
- Break large projects into smaller steps
- Learn to say no

**6. Social Support:**
- Talk to friends and family
- Join support groups
- Don't isolate yourself

**Healthy Lifestyle Habits:**
- Eat balanced meals
- Get enough sleep
- Limit caffeine and alcohol
- Take regular breaks

**When to Seek Help:**
If stress becomes overwhelming and affects daily life, consider professional help.`
    }
  ];

  const categories = [
    { id: 'all', label: 'All Articles' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'fitness', label: 'Fitness' },
    { id: 'mentalHealth', label: 'Mental Health' },
    { id: 'wellness', label: 'Wellness' }
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const handleReadArticle = (article) => {
    setSelectedArticle(article);
    setShowModal(true);
  };

  const getCategoryBadge = (category) => {
    const badges = {
      nutrition: 'bg-success',
      fitness: 'bg-warning',
      mentalHealth: 'bg-info',
      wellness: 'bg-primary'
    };
    return badges[category] || 'bg-secondary';
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.healthBlog}
            </span>
            <h2 className="section-title">Health Blog</h2>
            <p className="section-subtitle">Read health articles and stay informed</p>
          </div>

          <div className="dashboard-card mb-4">
            <div className="card-header-custom">
              <h5 className="card-title-custom mb-0">Browse Articles</h5>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`btn ${selectedCategory === category.id ? 'btn-primary-custom' : 'btn-outline-primary'}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredArticles.map((article) => (
              <div key={article.id} className="col-md-6 col-lg-4">
                <div className="card card-custom h-100">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="card-img-top"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className={`badge ${getCategoryBadge(article.category)}`}>
                        {categories.find(c => c.id === article.category)?.label || article.category}
                      </span>
                      <small className="text-muted">{article.readTime}</small>
                    </div>
                    <h5 className="card-title fw-bold mb-2">{article.title}</h5>
                    <p className="card-text text-muted small mb-3">{article.excerpt}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <i className="bi bi-person me-1"></i>{article.author}
                      </small>
                      <small className="text-muted">
                        <i className="bi bi-calendar me-1"></i>{new Date(article.date).toLocaleDateString()}
                      </small>
                    </div>
                    <button 
                      className="btn btn-primary-custom w-100 mt-3"
                      onClick={() => handleReadArticle(article)}
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && selectedArticle && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{selectedArticle.title}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title}
                  className="img-fluid rounded mb-4"
                  style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
                />
                <div className="d-flex justify-content-between align-items-center mb-3 text-muted">
                  <span>
                    <i className="bi bi-person me-1"></i>{selectedArticle.author}
                  </span>
                  <span>
                    <i className="bi bi-calendar me-1"></i>{new Date(selectedArticle.date).toLocaleDateString()}
                  </span>
                  <span>
                    <i className="bi bi-clock me-1"></i>{selectedArticle.readTime}
                  </span>
                </div>
                <div className="article-content" style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>
                  {selectedArticle.content}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default HealthBlog;
