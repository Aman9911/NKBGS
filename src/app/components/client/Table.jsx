import pdfUploadService from "@/appwrite/pdfUploadService";
import { MdDelete } from "react-icons/md";

const Table = ({ tHead, tData, editBtn = false, handleDelete }) => {
  const handlePdf = async (id) => {
    try {
      const fileDownload = await pdfUploadService.getFileDownload(id);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {}
  };

  return (
    <div className="overflow-x-auto rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
      <table className="table-auto min-w-full text-sm">
        <thead className="bg-[#10243A] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
          <tr>
            {tHead?.map((head, index) => (
              <th
                key={index}
                scope="col"
                className="px-6 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
          {tData?.map((data, index) => (
            <tr
              key={index}
              className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
            >
              <td className="px-6 py-3.5 text-left font-medium">{data.subject}</td>
              <td className="px-6 py-3.5 text-left">
                <p
                  className="cursor-pointer text-[#10243A] dark:text-[#C8A96B] hover:text-[#C8A96B] font-nav font-semibold max-w-fit inline-block underline decoration-[#C8A96B]"
                  onClick={(e) => handlePdf(data.link)}
                >
                  Read and download
                </p>
                {editBtn && (
                  <p
                    className="inline-block ml-3 hover:cursor-pointer text-lg text-[#687887] hover:text-[#10243A]"
                    onClick={() => handleDelete(data)}
                  >
                    <MdDelete />
                  </p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
