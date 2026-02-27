<template>
  <div>
    <header>
      <router-link to="/">홈</router-link>
      <button type="button" @click="temporarySave">임시저장</button>
      <button type="button" @click="submitPost">글 게시</button>
    </header>
    <main>
      <section>
        <article>
          <select v-model="selectedCat.mainCategory">
            <option
              v-for="mainCat in categories.mainCategories"
              :key="mainCat.id"
              :value="mainCat.id"
            >
              {{ mainCat.name }}
            </option>
          </select>
          <select v-model="selectedCat.subCategory">
            <option
              v-for="subCat in categories.filteredSubCategories"
              :key="subCat.id"
              :value="subCat.id"
            >
              {{ subCat.name }}
            </option>
          </select>
          <select v-model="isPublic">
            <option :value="true">공개</option>
            <option :value="false">비공개</option>
          </select>
        </article>
        <article>
          <div>
            <label for="mainCatAdd">메인 카테고리:</label
            ><input
              id="mainCatAdd"
              v-model="mainCategoryName"
              name="mainCatAdd"
              type="text"
            />
          </div>
          <div>
            <label for="subCatAdd">서브 카테고리:</label
            ><input
              id="subCatAdd"
              v-model="subCategoryName"
              name="subCatAdd"
              type="text"
            />
          </div>
          <button type="button" @click="submitCategoryAdd">
            카테고리 추가
          </button>
        </article>
        <article>
          <label for="postTitle">제목:</label>
          <input
            v-model="postTitle"
            id="postTitle"
            name="postTitle"
            type="text"
          />
        </article>
      </section>
      <!--      QUILL-->
      <article>
        <textarea
          v-model="postContent"
          name="postContent"
          id="postContent"
          cols="30"
          rows="10"
        ></textarea>
      </article>
    </main>
  </div>
</template>

<script>
import { http } from "../../http/http.js";

export default {
  name: "PostWritePage",
  // 상태
  data() {
    return {
      mainCategoryName: "",
      subCategoryName: "",
      postTitle: "",
      postContent: [],
      isPublic: true,
      categories: {
        mainCategories: [],
        subCategories: [],
        filteredSubCategories: [],
      },
      selectedCat: {
        mainCategory: "",
        subCategory: "",
      },
    };
  },
  //
  // 메서드
  methods: {
    async submitCategoryAdd() {
      const data = {
        mainCategoryName: this.mainCategoryName,
        subCategoryName: this.subCategoryName,
      };

      const response = await http.post("/api/category", data);
      alert(
        `추가된 카테고리 - 메인:${response.data.mainCategory.name}, 서브: ${response.data.subCategory.name}`,
      );
    },
    async submitPost() {
      if (!this.selectedCat.mainCategory) {
        alert("메인카테고리를 선택해주세요.");
        return;
      }
      if (!this.selectedCat.subCategory) {
        alert("서브카테고리를 선택해주세요.");
        return;
      }
      if (!this.postTitle.trim()) {
        alert("제목을 적어주세요.");
        return;
      }

      if (confirm("작성하신 글을 완료하고 게시하시겠습니까?")) {
        const temp = localStorage.getItem("temporarySave");
        if (temp) {
          localStorage.removeItem("temporarySave");
        }
        const blocks = this.postContent
          ? this.postContent
              .split("\n")
              .map((line) => ({ type: "text", content: line }))
          : [{ type: "text", content: "" }];

        const data = {
          title: this.postTitle,
          categoryId: this.selectedCat.subCategory,
          blocks,
          isPublic: this.isPublic,
        };
        const response = await http.post("/api/post", data);
        alert(`요청된 게시글: ${JSON.stringify(response.data)}`);
        this.$router.push("/");
      }
    },
    async fetchCategories() {
      const response = await http.get("/api/category/all");
      const categories = response.data;
      this.categories.mainCategories = categories.filter(
        (c) => c.parent_id === null,
      );
      this.categories.subCategories = categories.filter(
        (c) => c.parent_id !== null,
      );
    },
    temporarySave() {
      if (confirm("임시저장하시겠습니까?")) {
        const blocks = this.postContent
          .split("\n")
          .map((line) => ({ type: "text", content: line }));

        localStorage.setItem(
          "temporarySave",
          JSON.stringify({
            mainCategory: this.selectedCat.mainCategory,
            subCategory: this.selectedCat.subCategory,
            isPublic: this.isPublic,
            title: this.postTitle,
            blocks,
          }),
        );
      }
    },
    temporaryLoad() {
      const temp = JSON.parse(localStorage.getItem("temporarySave"));
      if (temp) {
        if (confirm("작성중이던 내용이 있습니다.\n불러오시겠습니까?")) {
          this.selectedCat.mainCategory = temp.mainCategory;
          this.selectedCat.subCategory = temp.subCategory;
          this.isPublic = temp.isPublic;
          this.postTitle = temp.postTitle;
          this.postContent = temp.blocks.map((b) => b.content).join("\n");
        }
      }
    },
  },
  //
  // 마운트시
  async mounted() {
    await this.fetchCategories();
    this.temporaryLoad();
  },
  //
  // 상태 변화 감지
  watch: {
    "selectedCat.mainCategory"(newValue) {
      this.categories.filteredSubCategories =
        this.categories.subCategories.filter((c) => c.parent_id === newValue);
    },
  },
  //
};
</script>

<style scoped></style>
