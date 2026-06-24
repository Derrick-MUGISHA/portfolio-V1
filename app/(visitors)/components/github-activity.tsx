"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { formatDistanceToNow } from "date-fns"
import { Github, GitBranch, Star, GitFork, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/(visitors)/components/ui/card"
import { Badge } from "@/app/(visitors)/components/ui/badge"
import type { GitHubData } from "@/types/github"
import { GitHubCalendar } from "react-github-calendar"
import { useTheme } from "next-themes"

interface GitHubActivityProps {
  data: GitHubData | null
}

export default function GitHubActivity({ data }: GitHubActivityProps) {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && (theme === "dark" || resolvedTheme === "dark")

  if (!data) {
    return (
      <Card className="bg-background/50 backdrop-blur-sm border-border">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground py-8">No GitHub data available. Please check back later.</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-12">
      
      {/* 1. Contributions Calendar First */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="h-5 w-5 text-emerald-500" />
          <h3 className="text-2xl font-bold">GitHub Contributions</h3>
        </div>
        
        <Card className="bg-card/40 backdrop-blur-sm border-border overflow-hidden">
          <CardContent className="p-4 sm:p-6 flex justify-center overflow-x-auto">
            <div className="min-w-fit">
              {mounted && (
                <GitHubCalendar 
                  username={data.username} 
                  colorScheme={isDark ? "dark" : "light"}
                  blockSize={14}
                  blockMargin={4}
                  fontSize={14}
                />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2. Top Repositories */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Github className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-2xl font-bold">Top Repositories</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.repositories.slice(0, 6).map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/40 backdrop-blur-sm border-border hover:bg-muted/50 hover:border-border/80 transition-all flex flex-col group">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Github className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <a href={repo.url} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-primary transition-colors line-clamp-1">
                      {repo.name}
                    </a>
                  </CardTitle>
                  <CardDescription className="line-clamp-2 text-sm mt-2 min-h-[40px]">
                    {repo.description || "No description provided"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <Badge key={topic} variant="secondary" className="bg-secondary/50 text-xs">
                        {topic}
                      </Badge>
                    ))}
                    {repo.topics.length > 3 && (
                      <Badge variant="secondary" className="bg-secondary/50 text-xs">
                        +{repo.topics.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                  <div className="flex items-center text-muted-foreground text-xs space-x-4">
                    <div className="flex items-center font-medium">
                      <Star className="mr-1 h-3.5 w-3.5 text-amber-500" />
                      {repo.stars}
                    </div>
                    <div className="flex items-center font-medium">
                      <GitFork className="mr-1 h-3.5 w-3.5" />
                      {repo.forks}
                    </div>
                  </div>
                  <div className="text-muted-foreground/70 text-xs truncate max-w-[120px]">
                    {formatDistanceToNow(new Date(repo.updatedAt))} ago
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}