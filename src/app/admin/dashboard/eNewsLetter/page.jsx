"use client";
import AdminDocumentManager from "@/app/components/AdminDocumentManager";
import newsLetterService from "@/appwrite/appwriteNewsLetter";
import React from "react";

const ENewsLetterPage = () => {
  return (
    <AdminDocumentManager
      eyebrow="School Publications"
      uploadTitle="Upload E-Newsletter"
      listTitle="Published E-Newsletters"
      publicHref="/eNewsLetter"
      fetchItems={() => newsLetterService.getNewsLetter()}
      createItem={(file) =>
        newsLetterService.createNewsLetter({
          name: file.name,
          link: file.$id,
        })
      }
      deleteItem={(id) => newsLetterService.deleteNewsLetter(id)}
    />
  );
};

export default ENewsLetterPage;
