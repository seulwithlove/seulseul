import type { QuartzConfig } from "./quartz/cfg";
import * as Plugin from "./quartz/plugins";
import * as Component from "./quartz/components";

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
	configuration: {
		pageTitle: "seulseul",
		pageTitleSuffix: "",
		enableSPA: true,
		enablePopovers: true,
		analytics: {
			provider: "google",
			tagId: "G-JCPJE428HJ",
		},
		locale: "en-GB",
		baseUrl: "seulwithlove.github.io/seulseul",
		ignorePatterns: ["private", "templates", ".obsidian", "excalidraw/**", "temp"],
		defaultDateType: "modified",
		theme: {
			fontOrigin: "googleFonts",
			cdnCaching: true,
			typography: {
				header: "IBM Plex Sans KR",
				body: "IBM Plex Sans KR",
				code: "IBM Plex Mono",
			},
			colors: {
				lightMode: {
					light: "#fcfcfc",
					lightgray: "#e6eaee",
					gray: "#8a96a3",
					darkgray: "#2a3540",
					dark: "#0f1b2d",
					secondary: "#394b70",
					tertiary: "#6b7da6",
					highlight: "#394b7014",
					textHighlight: "#fff23688",
				},
				darkMode: {
					light: "#14181d",
					lightgray: "#2b333d",
					gray: "#8a96a3",
					darkgray: "#cfd6de",
					dark: "#eef2f6",
					secondary: "#b8c5e0",
					tertiary: "#8f9fc4",
					highlight: "#b8c5e01f",
					textHighlight: "#b3aa0288",
				},
			},
		},
	},
	plugins: {
		transformers: [
			Plugin.FrontMatter(),
			Plugin.CreatedModifiedDate({
				priority: ["frontmatter", "filesystem", "git"],
			}),
			// 본문 변경 기준 날짜 (폴더 이동은 수정으로 치지 않음)
			Plugin.ContentDates(),
			Plugin.SyntaxHighlighting({
				theme: {
					light: "github-light",
					dark: "github-dark",
				},
				keepBackground: false,
			}),
			Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
			Plugin.GitHubFlavoredMarkdown(),
			Plugin.BlankLines(),
			// Enter 한 번 = 줄바꿈 (Obsidian 과 동일)
			Plugin.HardLineBreaks(),
			Plugin.TableOfContents(),
			Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
			Plugin.Description(),
			Plugin.Latex({ renderEngine: "katex" }),
		],
		filters: [Plugin.RemoveDrafts()],
		emitters: [
			Plugin.AliasRedirects(),
			Plugin.ComponentResources(),
			Plugin.ContentPage(),
			// 분야 폴더 → 키워드 필터, projects/ → 프로젝트 제목 목록 (components/pages/SiteFolderContent.tsx)
			Plugin.FolderPage({ pageBody: Component.SiteFolderContent() }),
			Plugin.TagPage(),
			Plugin.ContentIndex({
				enableSiteMap: true,
				enableRSS: false,
			}),
			Plugin.Assets(),
			Plugin.Static(),
			Plugin.Favicon(),
			Plugin.NotFoundPage(),
			// Comment out CustomOgImages to speed up build time
			Plugin.CustomOgImages(),
		],
	},
};

export default config;
