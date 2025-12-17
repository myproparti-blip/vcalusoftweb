import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CalendarDays, User, Clock, Share2 } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Article - Valu Soft Blog',
  description: 'Read the latest articles from Valu Soft about property valuation.',
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const posts: Record<string, any> = {
    'reduce-valuation-time': {
      title: 'How to Reduce Property Valuation Time by 50%',
      author: 'Sarah Johnson',
      date: 'Dec 15, 2024',
      category: 'Best Practices',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
      content: `
        <p>Property valuation is a time-consuming process that requires attention to detail and accuracy. However, with the right tools and strategies, you can significantly reduce the time spent on each valuation while maintaining quality.</p>
        
        <h2>1. Streamline Data Collection</h2>
        <p>The first step in reducing valuation time is to streamline your data collection process. Using a mobile app like Valu Soft, field engineers can collect property details directly from the site with pre-built data entry shortcuts and dropdowns. This eliminates the need for manual data entry later.</p>
        
        <h2>2. Automate Report Generation</h2>
        <p>Once data is collected, report generation should be automated. Valu Soft can automatically generate reports in your client's preferred format, reducing manual formatting time by hours.</p>
        
        <h2>3. Use Templates and Standards</h2>
        <p>Create standardized templates for different property types and client formats. This consistency makes the process faster and more reliable.</p>
        
        <h2>4. Implement Quality Checks</h2>
        <p>Build automated quality checks into your workflow to catch errors early before they become costly rework.</p>
        
        <h2>5. Train Your Team</h2>
        <p>Ensure your team is properly trained on the tools and processes. Well-trained professionals work faster and make fewer mistakes.</p>
        
        <p>By implementing these strategies, most firms see a 40-50% reduction in valuation time within the first month of using Valu Soft.</p>
      `,
    },
  }

  const post = posts[params.slug] || posts['reduce-valuation-time']
  const relatedPosts = [
    { slug: 'digital-transformation', title: 'Digital Transformation in Real Estate Valuation' },
    { slug: 'data-management', title: 'Data Management Best Practices for Valuers' },
    { slug: 'team-building', title: 'Building a High-Performance Valuation Team' },
  ]

  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />

      {/* Article Header */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>

          <div className="space-y-6">
            <div>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-4">
                {post.category}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 leading-tight">
                {post.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-96 object-cover rounded-2xl mb-12 border-2 border-slate-200"
        />
      </div>

      {/* Article Content */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div
            className="prose prose-lg max-w-none text-slate-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-950">Share this article</h3>
              <div className="flex gap-3">
                <Button variant="outline" size="icon" className="rounded-lg">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-950 mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relPost, index) => (
              <Card key={index} className="p-6 border-2 border-slate-200 hover:border-blue-300 transition-colors duration-300">
                <h3 className="font-bold text-slate-950 mb-4 hover:text-blue-600 transition-colors">
                  <Link href={`/blog/${relPost.slug}`}>{relPost.title}</Link>
                </h3>
                <Link href={`/blog/${relPost.slug}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    Read More
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
