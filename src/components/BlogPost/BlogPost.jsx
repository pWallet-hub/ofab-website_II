import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowRight, FaCalendarAlt, FaSearch, FaUser } from 'react-icons/fa';
import './BlogPost.css';
import { blogData, getBlogById } from '../../data/blogData';

function BlogPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    setError(null);
    getBlogById(id)
      .then(setPost)
      .catch(fetchError => {
        console.error('Error fetching data: ', fetchError);
        setError('Failed to load blog post');
        setPost(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading || error || !post) {
    return (
      <main className='blog-detail-status' aria-live='polite'>
        {loading ? 'Loading article...' : error || 'No post found'}
      </main>
    );
  }

  const search = searchTerm.trim().toLowerCase();
  const recentPosts = blogData
    .filter(article => article._id !== post._id)
    .slice()
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .filter(article => !search || `${article.title} ${article.articleSummary}`.toLowerCase().includes(search))
    .slice(0, 3);

  return (
    <main className='blog-detail-page'>
      <section className='blog-detail-hero' aria-labelledby='blog-detail-heading'>
        <div className='blog-detail-hero-content'>
          <h1 id='blog-detail-heading'>{post.title}</h1>
          {post.articleSummary && <p>{post.articleSummary}</p>}
        </div>
      </section>

      <div className='blog-detail-layout'>
        <article className='blog-detail-article'>
          {post.mainPhoto && (
            <img src={post.mainPhoto} alt={post.title} className='blog-detail-image' />
          )}
          <div className='blog-detail-article-body'>
            <div className='blog-detail-meta'>
              {post.author && (
                <span><FaUser aria-hidden='true' />By {post.author}</span>
              )}
              {post.publicationDate && (
                <time dateTime={post.publicationDate}>
                  <FaCalendarAlt aria-hidden='true' />
                  {new Date(post.publicationDate).toLocaleDateString('en-US', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
              )}
            </div>

            <h2 className='blog-detail-title'>{post.title}</h2>
            {post.articleSummary && (
              <p className='blog-detail-summary'>{post.articleSummary}</p>
            )}
            {post.content && (
              <div
                className='blog-detail-content'
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            )}
            {post.link && (
              <a href={post.link} target='_blank' rel='noopener noreferrer' className='blog-detail-source'>
                Read Original Article
                <FaArrowRight aria-hidden='true' />
              </a>
            )}
          </div>
        </article>

        <aside className='blog-detail-sidebar' aria-label='More articles and navigation'>
          <section className='blog-detail-widget'>
            <h2><FaSearch aria-hidden='true' />Search</h2>
            <form
              className='blog-detail-search'
              role='search'
              onSubmit={event => event.preventDefault()}
            >
              <label className='visually-hidden' htmlFor='related-article-search'>Search articles</label>
              <input
                id='related-article-search'
                type='search'
                placeholder='Search articles'
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
              />
              <button type='submit' aria-label='Search articles'>
                <FaSearch aria-hidden='true' />
              </button>
            </form>
          </section>

          <section className='blog-detail-widget'>
            <h2><FaArrowRight aria-hidden='true' />Explore OFAB</h2>
            <nav className='blog-detail-explore' aria-label='Explore OFAB'>
              <Link to='/News'>News &amp; Updates</Link>
              <Link to='/activities'>Activities</Link>
              <Link to='/who-we-are'>Who We Are</Link>
            </nav>
          </section>

          <section className='blog-detail-widget'>
            <h2><FaArrowRight aria-hidden='true' />Recent News</h2>
            {recentPosts.length > 0 ? (
              <div className='blog-detail-recent-list'>
                {recentPosts.map(article => (
                  <Link
                    to={`/blog-post/${article._id}`}
                    className='blog-detail-recent-item'
                    key={article._id}
                  >
                    <img src={article.mainPhoto} alt='' />
                    <span>
                      <strong>{article.title}</strong>
                      <time dateTime={article.publicationDate}>
                        {new Date(article.publicationDate).toLocaleDateString('en-US', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className='blog-detail-empty'>No matching articles.</p>
            )}
          </section>

          <section className='blog-detail-widget blog-detail-article-info'>
            <h2><FaUser aria-hidden='true' />Article Details</h2>
            {post.author && <p><strong>Author</strong><span>{post.author}</span></p>}
            {post.publicationDate && (
              <p>
                <strong>Published</strong>
                <span>{new Date(post.publicationDate).toLocaleDateString('en-US', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}</span>
              </p>
            )}
            {post.activitySource && (
              <p><strong>Source</strong><span>{post.activitySource}</span></p>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}

export default BlogPost;
