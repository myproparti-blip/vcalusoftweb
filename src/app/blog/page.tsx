import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CalendarDays, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Blog - Valu Soft',
  description: 'Latest insights, tips, and updates about property valuation software.',
}

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: 'How to Reduce Property Valuation Time by 50%',
      excerpt: 'Learn proven strategies and best practices used by successful valuation firms to streamline their workflow.',
      date: 'Dec 15, 2024',
      author: 'Sarah Johnson',
      category: 'Best Practices',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Digital Transformation in Real Estate Valuation',
      excerpt: 'Explore how technology is revolutionizing the property valuation industry and what it means for professionals.',
      date: 'Dec 12, 2024',
      author: 'Michael Chen',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop',
      readTime: '7 min read',
    },
    {
      id: 3,
      title: 'Data Management Best Practices for Valuers',
      excerpt: 'Secure your client data and ensure compliance with industry standards using these proven methods.',
      date: 'Dec 10, 2024',
      author: 'Emma Wilson',
      category: 'Security',
      image: 'https://images.unsplash.com/photo-1563986768609-322d74d440d5?w=600&h=400&fit=crop',
      readTime: '6 min read',
    },
    {
      id: 4,
      title: 'Building a High-Performance Valuation Team',
      excerpt: 'Create a collaborative environment that maximizes productivity and improves valuation accuracy.',
      date: 'Dec 8, 2024',
      author: 'David Kumar',
      category: 'Management',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      readTime: '5 min read',
    },
    {
      id: 5,
      title: 'Client Reporting That Impresses',
      excerpt: 'Deliver professional, customized reports that exceed client expectations and strengthen relationships.',
      date: 'Dec 5, 2024',
      author: 'Lisa Anderson',
      category: 'Client Relations',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
      readTime: '4 min read',
    },
    {
      id: 6,
      title: 'Mobile Valuation: The Future is Here',
      excerpt: 'Discover how mobile-first valuation tools are transforming on-site data collection and decision-making.',
      date: 'Dec 1, 2024',
      author: 'James Martinez',
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&h=400&fit=crop',
      readTime: '6 min read',
    },
  ]

  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <div className="inline-flex items-center space-x-2">
              <div className="h-1 w-8 bg-blue-600 rounded-full" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Insights</span>
              <div className="h-1 w-8 bg-blue-600 rounded-full" />
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight">
              Latest Articles & Resources
            </h1>
            <p className="text-xl text-slate-600">
              Stay updated with industry insights, best practices, and tips to maximize your valuation business.
            </p>
          </div>

          {/* Featured Article */}
          <Card className="mb-16 overflow-hidden border border-slate-200 hover:border-blue-300 hover:shadow-card-lg transition-all duration-200 ease-smooth">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <img
                src={articles[0].image}
                alt={articles[0].title}
                className="w-full h-64 md:h-full object-cover"
              />
              <div className="p-8 md:p-12 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                      {articles[0].category}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <CalendarDays className="h-4 w-4" />
                      {articles[0].date}
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-950">
                    {articles[0].title}
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {articles[0].excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-200 mt-6">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-600">By {articles[0].author}</span>
                    <span className="text-sm text-slate-500">• {articles[0].readTime}</span>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-2">
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Articles Grid */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-950">More Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.slice(1).map((article) => (
                <Card
                    key={article.id}
                    className="overflow-hidden flex flex-col border border-slate-200 hover:border-blue-300 hover:shadow-card-lg hover:-translate-y-1 transition-all duration-200 ease-smooth group"
                  >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6 flex flex-col flex-1">
                    <div className="mb-4">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-950 mb-3 group-hover:text-blue-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs text-slate-600">
                      <div className="space-y-1">
                        <p className="font-medium">{article.author}</p>
                        <p>{article.date}</p>
                      </div>
                      <span className="text-slate-500">{article.readTime}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
