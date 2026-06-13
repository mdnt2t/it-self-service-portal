import { kb, type KbArticle } from "@/lib/kb"

export type RetrievalResult = {
  article: KbArticle
  score: number
  /** Distinct query terms that matched something in the article. */
  matchedTerms: string[]
}

const STOP_WORDS = new Set([
  "the",
  "a",
  "an",
  "is",
  "are",
  "was",
  "were",
  "be",
  "to",
  "of",
  "in",
  "on",
  "for",
  "and",
  "or",
  "my",
  "me",
  "i",
  "it",
  "this",
  "that",
  "with",
  "when",
  "how",
  "do",
  "does",
  "can",
  "cant",
  "won",
  "wont",
  "not",
  "no",
  "have",
  "has",
  "get",
  "getting",
  "keep",
  "keeps",
  "help",
  "please",
  "issue",
  "problem",
  "trouble",
])

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
}

/**
 * Field weights — title and explicit keywords are the strongest signals,
 * symptoms next, then the system label.
 */
const WEIGHTS = {
  title: 5,
  keyword: 4,
  symptom: 3,
  system: 2,
}

function scoreArticle(
  terms: string[],
  article: KbArticle,
): { score: number; matchedTerms: string[] } {
  const titleTokens = new Set(tokenize(article.title))
  const systemTokens = new Set(tokenize(article.system))
  const symptomText = article.symptoms.join(" ").toLowerCase()
  const keywordSet = article.keywords.map((k) => k.toLowerCase())

  let score = 0
  const matched = new Set<string>()

  for (const term of terms) {
    let termMatched = false

    if (titleTokens.has(term)) {
      score += WEIGHTS.title
      termMatched = true
    }

    // Keyword match: exact token or substring of a multi-word keyword.
    if (
      keywordSet.some((k) => k === term || k.split(/\s+/).includes(term))
    ) {
      score += WEIGHTS.keyword
      termMatched = true
    }

    if (symptomText.includes(term)) {
      score += WEIGHTS.symptom
      termMatched = true
    }

    if (systemTokens.has(term)) {
      score += WEIGHTS.system
      termMatched = true
    }

    if (termMatched) matched.add(term)
  }

  // Reward articles that match a larger share of the query's meaningful terms.
  if (terms.length > 0) {
    const coverage = matched.size / terms.length
    score += coverage * 3
  }

  return { score, matchedTerms: [...matched] }
}

/**
 * Score every KB article against the query and return the top matches,
 * strongest first. Pure term scoring — no embeddings or external services.
 */
export function retrieve(query: string, limit = 3): RetrievalResult[] {
  const terms = [...new Set(tokenize(query))]
  if (terms.length === 0) return []

  return kb
    .map((article) => {
      const { score, matchedTerms } = scoreArticle(terms, article)
      return { article, score, matchedTerms }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

/**
 * Minimum score for the top result to be considered a confident match.
 * Below this, the assist route reports "no_match" so the UI can route the
 * user to browsing or escalation instead of showing a weak answer.
 */
export const MATCH_THRESHOLD = 6
