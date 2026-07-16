import React, { useState } from 'react';
import { useGetNews } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Newspaper, ExternalLink, Calendar, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function News() {
  const [category, setCategory] = useState<string>('');
  const [search, setSearch] = useState('');
  
  const { data: news, isLoading } = useGetNews({ 
    category: category || undefined,
    q: search || undefined
  });

  const categories = [
    { id: '', label: 'All News' },
    { id: 'bitcoin', label: 'Bitcoin' },
    { id: 'ethereum', label: 'Ethereum' },
    { id: 'defi', label: 'DeFi' },
    { id: 'regulation', label: 'Regulation' },
    { id: 'nft', label: 'NFTs' }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Newspaper className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Market Intelligence</h1>
            <p className="text-muted-foreground">Curated crypto news and analysis.</p>
          </div>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search news..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-muted-foreground/20"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 hide-scrollbar">
        {categories.map(c => (
          <Button
            key={c.id}
            variant={category === c.id ? "default" : "secondary"}
            onClick={() => setCategory(c.id)}
            className="rounded-full px-6 whitespace-nowrap"
          >
            {c.label}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(9).fill(0).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="h-48 w-full rounded-none" />
              <CardContent className="p-5">
                <div className="flex gap-2 mb-3">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-24" />
                </div>
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-6 w-4/5 mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-4" />
                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : news?.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-lg border border-dashed">
          <Newspaper className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          <h3 className="text-xl font-semibold mb-2">No articles found</h3>
          <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news?.map((article) => (
            <a key={article.id} href={article.url} target="_blank" rel="noreferrer" className="group flex h-full">
              <Card className="flex flex-col overflow-hidden hover:border-primary/50 transition-colors w-full bg-card/50 backdrop-blur-sm">
                {article.image_url ? (
                  <div className="h-48 overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                    <img 
                      src={article.image_url} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-muted/50 flex items-center justify-center">
                    <Newspaper className="w-12 h-12 text-muted-foreground/30" />
                  </div>
                )}
                
                <CardContent className="p-5 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {article.categories.slice(0, 2).map(cat => (
                      <Badge key={cat} variant="secondary" className="text-xs px-2 py-0 h-5 font-normal capitalize">
                        {cat.replace('-', ' ')}
                      </Badge>
                    ))}
                  </div>
                  
                  <h3 className="text-lg font-bold leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-3">
                    {article.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                    {article.body}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{article.source}</span>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {formatDistanceToNow(new Date(article.published_at), { addSuffix: true })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
