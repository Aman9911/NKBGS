import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";

const PtaBodyData = [
  {
    class: "Pre School",
    name: "Sandeep gagan",
    contact: 9876543210,
    email: "sandeep.gagan@gmail.com",
  },
  {
    class: "Pre Primary",
    name: "Mandeep",
    contact: 9876543210,
    email: "mandeep@gmail.com",
  },
  {
    class: "I",
    name: "Randeep",
    contact: 9876543210,
    email: "Randeep@gmail.com",
  },
  {
    class: "II",
    name: "Chandeep",
    contact: 9876543210,
    email: "chandeep@gmail.com",
  },
  {
    class: "III",
    name: "Handeep",
    contact: 9876543210,
    email: "handeep@gmail.com",
  },
  {
    class: "IV",
    name: "Sandy",
    contact: 9876543210,
    email: "sandy@gmail.com",
  },
  {
    class: "V",
    name: "Candy",
    contact: 9876543210,
    email: "candy@gmail.com",
  },
  {
    class: "VI",
    name: "Mandy",
    contact: 9876543210,
    email: "mandy@gmail.com",
  },
  {
    class: "VII",
    name: "Pandy",
    contact: 9876543210,
    email: "pandy@gmail.com",
  },
  {
    class: "VIII",
    name: "Sonu",
    contact: 9876543210,
    email: "sonu@gmail.com",
  },
  {
    class: "IX",
    name: "Golu",
    contact: 9876543210,
    email: "golu@gmail.com",
  },
  {
    class: "X",
    name: "Monu",
    contact: 9876543210,
    email: "monu@gmail.com",
  },
  {
    class: "XI",
    name: "Tony",
    contact: 9876543210,
    email: "tony@gmail.com",
  },
  {
    class: "XII",
    name: "Rony",
    contact: 9876543210,
    email: "rony.mony@gmail.com",
  },
];

export const metadata = {
  title: "PTA Body",
};

const PtaBody = () => {
  return (
    <Container>
      <PageHeader
        eyebrow="Parent Partnership"
        title="Elected Members of PTA Body"
        subtitle="Parent representatives collaborating with the school across every grade."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="overflow-x-auto rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
          <table className="min-w-full text-xs md:text-sm">
            <thead className="bg-[#10243A] text-[#C8A96B] font-nav uppercase tracking-wider">
              <tr className="border-b border-[#C8A96B]/40">
                <th className="px-4 py-3.5 text-center font-semibold">
                  Representative of Class
                </th>
                <th className="px-4 py-3.5 text-center font-semibold">
                  Name
                </th>
                <th className="px-4 py-3.5 text-center font-semibold">
                  Contact no.
                </th>
                <th className="px-4 py-3.5 text-center font-semibold">
                  Email ID
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
              {PtaBodyData.map((item) => (
                <tr
                  key={item.class}
                  className="text-center text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
                >
                  <td className="px-4 py-3 font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    {item.class}
                  </td>
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3 text-[#687887] dark:text-[#CBD5E1]">
                    {item.contact}
                  </td>
                  <td className="px-4 py-3 text-[#687887] dark:text-[#CBD5E1]">
                    {item.email}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Container>
  );
};

export default PtaBody;
