import type { PageLayout, SharedLayout } from "./quartz/cfg";
import * as Component from "./quartz/components";

// 1 column 배치 (quartz/styles/custom.scss): left = header, right = 본문 아래
const headerRow = [
	Component.PageTitle(),
	Component.Search(),
	Component.Darkmode(),
];

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
	head: Component.Head(),
	header: [],
	// 프로젝트 페이지의 '관련 글', 홈의 '최근 글' (해당 페이지가 아니면 아무것도 그리지 않음)
	afterBody: [Component.PostKeywords(), Component.RelatedPosts(), Component.HomeSections()],
	footer: Component.Footer({
		links: {
			GitHub: "https://github.com/seulwithlove",
		},
	}),
};

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
	beforeBody: [
		Component.ConditionalRender({
			component: Component.Breadcrumbs(),
			condition: (page) => page.fileData.slug !== "index",
		}),
		Component.ConditionalRender({
			component: Component.ArticleTitle(),
			condition: (page) => page.fileData.slug !== "index",
		}),
		Component.ConditionalRender({
			component: Component.ContentMeta({
				showReadingTime: true,
				showModifiedTime: true, // This will show "Updated: [date]" when different from default
				showComma: true,
			}),
			condition: (page) => page.fileData.slug !== "index",
		}),
		Component.PostSummary(),
		Component.ProjectMeta(),
	],
	left: headerRow,
	// 홈은 본문 link 가 없어 graph 가 비어 보이므로 숨김
	right: [
		Component.ConditionalRender({
			component: Component.Graph(),
			condition: (page) => page.fileData.slug !== "index",
		}),
		Component.ConditionalRender({
			component: Component.Backlinks(),
			condition: (page) => page.fileData.slug !== "index",
		}),
	],
};

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
	beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
	left: headerRow,
	right: [],
};
