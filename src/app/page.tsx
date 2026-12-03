import { ScrapbookExperience } from "@/components/scrapbook/ScrapbookExperience";
import {
  SCRAPBOOK_COVER_CONTENT,
  SCRAPBOOK_INSIDE_PAGES,
  SCRAPBOOK_META,
} from "@/data/scrapbook";

export default function Home() {
  return (
    <ScrapbookExperience
      coverContent={SCRAPBOOK_COVER_CONTENT}
      insidePages={SCRAPBOOK_INSIDE_PAGES}
      totalPages={SCRAPBOOK_META.totalPages}
    />
  );
}
