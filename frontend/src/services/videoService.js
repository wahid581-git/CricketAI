import api from "./api";

export async function uploadVideo(
  file,
  analysisType,
  onProgress
) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("analysis_type", analysisType);

  const response = await api.post(
    "/video/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },

      onUploadProgress: (event) => {
        if (event.total) {
          const percent = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress(percent);
        }
      },
    }
  );

  return response.data;
}
