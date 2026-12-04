import type { JSX } from "preact";
import readingTime from "reading-time";
import { i18n } from "../i18n";
import { classNames } from "../util/lang";
import { Date as DateComponent } from "./Date";
import { TagLinks, isPost, tagsOf, topicOf } from "./portfolio";
import style from "./styles/contentMeta.scss";
import type { QuartzComponentConstructor, QuartzComponentProps } from "./types";

interface ContentMetaOptions {
	/**
	 * Whether to display reading time
	 */
	showReadingTime: boolean;
	showModifiedTime: boolean;
	showComma: boolean;
}

const defaultOptions: ContentMetaOptions = {
	showReadingTime: true,
	showModifiedTime: true,
	showComma: true,
};

export default ((opts?: Partial<ContentMetaOptions>) => {
	// Merge options with defaults
	const options: ContentMetaOptions = { ...defaultOptions, ...opts };

	function ContentMetadata({
		cfg,
		fileData,
		displayClass,
	}: QuartzComponentProps) {
		const text = fileData.text;

		if (text) {
			const segments: (string | JSX.Element)[] = [];

			if (fileData.dates) {
				// 작성일은 항상, 수정일은 본문이 작성일 이후에 바뀐 경우에만 함께 표시
				const { created, modified } = fileData.dates;
				segments.push(
					<span>
						created: <DateComponent date={created} locale={cfg.locale} />
					</span>,
				);
				if (
					options.showModifiedTime &&
					modified.toDateString() !== created.toDateString()
				) {
					segments.push(
						<span>
							updated: <DateComponent date={modified} locale={cfg.locale} />
						</span>,
					);
				}
			}

			// 글은 날짜 뒤에 분야 표시
			if (isPost(fileData)) {
				segments.push(<span>{topicOf(fileData)}</span>);
				const tags = tagsOf(fileData);
				if (tags.length > 0) {
					segments.push(<TagLinks tags={tags} from={fileData.slug!} />);
				}
			}

			// Display reading time if enabled
			if (options.showReadingTime) {
				const { minutes, words: _words } = readingTime(text);
				const displayedTime = i18n(
					cfg.locale,
				).components.contentMeta.readingTime({
					minutes: Math.ceil(minutes),
				});
				segments.push(<span>{displayedTime}</span>);
			}

			return (
				<p
					show-comma={options.showComma}
					class={classNames(displayClass, "content-meta")}
				>
					{segments}
				</p>
			);
		} else {
			return null;
		}
	}

	ContentMetadata.css = style;

	return ContentMetadata;
}) satisfies QuartzComponentConstructor;
