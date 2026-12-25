import { RichText } from "@payloadcms/richtext-lexical/react"
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical"

export function PostRichText({ data }: { data: SerializedEditorState }) {
  return (
    <div className="blog-content">
      <RichText data={data} />
    </div>
  )
}
