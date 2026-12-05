<template>
    <div v-html="renderedHtml" class="editable-markdown"/>
</template>

<script>
import MarkdownIt from "markdown-it";
import { defineComponent } from 'vue';

const markdown = new MarkdownIt();

export default defineComponent({
    name: "EditableMarkdown",
    props: {
        inputData: String
    },
    computed: {
        renderedHtml() {
            const unsafeData = markdown.render(this.inputData || '');
            return this.$sanitize(unsafeData);
        }
    }
})
</script>

<style lang="scss">
.editable-markdown a {
    color: blue;
}
</style>