import { useState } from "react";
import { readFileAsDataUrl } from "../utils/fileUtils";

function useEmployeeDocuments(employee, setEmployee) {

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const uploaded = await Promise.all(
      files.map(async (file) => ({
        name: file.name,
        type: file.type,
        size: file.size,
        dataUrl: await readFileAsDataUrl(file),
      }))
    );

    setEmployee((prev) => ({
      ...prev,
      documents: [...prev.documents, ...uploaded],
    }));

    e.target.value = "";
  };

  const removeDocument = (name) => {
    setEmployee((prev) => ({
      ...prev,
      documents: prev.documents.filter((doc) => doc.name !== name),
    }));
  };

  return { handleFiles, removeDocument };
}

export default useEmployeeDocuments;