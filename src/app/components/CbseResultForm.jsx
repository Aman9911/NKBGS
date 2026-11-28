"use client";
import { startRouteProgress } from "@/app/components/client/RouteProgress";
import Table from "@/app/components/Table";
import cbseResultClassXService from "@/appwrite/appwriteCbseResultClassX";
import imageUploadService from "@/appwrite/imageUploadService";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import SchoolAchieversModal from "./modals/SchoolAchieversModal";
import SchoolNinetyModal from "./modals/SchoolNinetyModal";
import SchoolSubjectWiseModal from "./modals/SchoolSubjectWiseModal";
import SchoolToppersModal from "./modals/SchoolToppersModal";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] disabled:opacity-65 disabled:cursor-not-allowed transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-1.5";

const SECTION_CONFIGS = [
  {
    key: "toppers",
    title: "School Toppers Details",
    description: "Highlight overall class toppers with percentage and photo.",
    addLabel: "Add Topper",
    emptyText: "No school toppers added yet.",
    tHead: ["Name", "Heading 1", "Heading 2", "Percentage", "Photo", "Action"],
  },
  {
    key: "achievers",
    title: "Perfect 100 Achievers",
    description: "Students who scored 100 marks in individual subjects.",
    addLabel: "Add Achiever",
    emptyText: "No perfect 100 achievers added yet.",
    tHead: ["Name", "Heading 1", "Heading 2", "Percentage", "Photo", "Action"],
  },
  {
    key: "ninetys",
    title: "Students Securing 90% & Above",
    description: "Roll numbers, student names, and aggregate percentages.",
    addLabel: "Add Student",
    emptyText: "No 90% & above students added yet.",
    tHead: ["Roll No.", "Student Name", "Percentage", "Action"],
  },
  {
    key: "subjectWises",
    title: "Subject-Wise Highest Marks",
    description: "Top scorers for each individual CBSE subject.",
    addLabel: "Add Subject Entry",
    emptyText: "No subject-wise entries added yet.",
    tHead: ["Subject", "Roll No.", "Student Name", "Percentage", "Action"],
  },
];

const getDefaultSession = () => {
  const currentYear = new Date().getFullYear();
  return `${currentYear - 1}-${currentYear - 2000}`;
};

const fetchIds = async (ids = [], getter) => {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const results = await Promise.all(
    ids.map(async (id) => {
      try {
        return await getter(id);
      } catch {
        return null;
      }
    })
  );
  return results.filter(Boolean);
};

const CbseResultForm = ({ cbse, grade = "X", onSuccess }) => {
  const router = useRouter();
  const listPath =
    grade === "XII"
      ? "/admin/dashboard/cbseResult-XII"
      : "/admin/dashboard/cbseResult-X";

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      session: getDefaultSession(),
      heading: "",
      heading2: "",
      heading3: "",
      heading4: "",
    },
  });

  const [cbseData, setCbseData] = useState({
    toppers: [],
    achievers: [],
    ninetys: [],
    subjectWises: [],
  });
  const [session, setSession] = useState(getDefaultSession);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modals, setModals] = useState({
    toppers: false,
    achievers: false,
    ninetys: false,
    subjectWises: false,
  });

  const toggleModal = (key) => {
    setModals((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const appendEntry = (key, entry) => {
    setCbseData((prev) => ({ ...prev, [key]: [...prev[key], entry] }));
    toggleModal(key);
  };

  useEffect(() => {
    if (!cbse) {
      const def = getDefaultSession();
      setSession(def);
      setValue("session", def);
      return;
    }

    let active = true;
    setSession(cbse.session || getDefaultSession());
    setValue("session", cbse.session || getDefaultSession());
    setValue("heading", cbse.heading || "");
    setValue("heading2", cbse.heading2 || "");
    setValue("heading3", cbse.heading3 || "");
    setValue("heading4", cbse.heading4 || "");

    Promise.all([
      fetchIds(
        cbse.topper,
        cbseResultClassXService.getTopperById.bind(cbseResultClassXService)
      ),
      fetchIds(
        cbse.achiever,
        cbseResultClassXService.getAchieverById.bind(cbseResultClassXService)
      ),
      fetchIds(
        cbse.ninety,
        cbseResultClassXService.getNinetyById.bind(cbseResultClassXService)
      ),
      fetchIds(
        cbse.subjectWise,
        cbseResultClassXService.getSubjectWiseById.bind(cbseResultClassXService)
      ),
    ]).then(([toppers, achievers, ninetys, subjectWises]) => {
      if (!active) return;
      setCbseData({ toppers, achievers, ninetys, subjectWises });
    });

    return () => {
      active = false;
    };
  }, [cbse, setValue]);

  const prepareEntryPayload = async (entry) => {
    const payload = { ...entry };
    if (payload.photo && typeof payload.photo !== "string") {
      const uploaded = await imageUploadService.uploadFile(payload.photo);
      if (uploaded?.$id) {
        payload.photo = uploaded.$id;
      }
    }
    return payload;
  };

  const persistSectionEntries = async (entries, createFn, updateFn) => {
    const ids = [];
    for (const entry of entries) {
      const payload = await prepareEntryPayload(entry);
      if (entry.$id && updateFn) {
        await updateFn(entry.$id, payload);
        ids.push(entry.$id);
      } else {
        const created = await createFn(payload);
        if (created?.$id) {
          ids.push(created.$id);
        }
      }
    }
    return ids;
  };

  const onSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      const [topper, achiever, ninety, subjectWise] = await Promise.all([
        persistSectionEntries(
          cbseData.toppers,
          cbseResultClassXService.createTopper.bind(cbseResultClassXService)
        ),
        persistSectionEntries(
          cbseData.achievers,
          cbseResultClassXService.createAchiever.bind(cbseResultClassXService)
        ),
        persistSectionEntries(
          cbseData.ninetys,
          cbseResultClassXService.createNinety.bind(cbseResultClassXService)
        ),
        persistSectionEntries(
          cbseData.subjectWises,
          cbseResultClassXService.createSubjectWise.bind(
            cbseResultClassXService
          )
        ),
      ]);

      const createResultFn =
        grade === "XII"
          ? cbseResultClassXService.createCbseResultClassXII.bind(
              cbseResultClassXService
            )
          : cbseResultClassXService.createCbseResultClassX.bind(
              cbseResultClassXService
            );

      const created = await createResultFn({
        heading: formData.heading,
        heading2: formData.heading2,
        heading3: formData.heading3,
        heading4: formData.heading4,
        session: formData.session || session,
        topper,
        achiever,
        ninety,
        subjectWise,
      });

      toast.success("Result published successfully", { position: "top-right" });
      reset();
      setCbseData({
        toppers: [],
        achievers: [],
        ninetys: [],
        subjectWises: [],
      });
      if (onSuccess) {
        onSuccess(created);
      }
    } catch (error) {
      console.error("Failed to publish CBSE result:", error);
      toast.error("Failed to publish CBSE result", { position: "top-right" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onUpdate = async (formData) => {
    setIsSubmitting(true);
    try {
      const [topper, achiever, ninety, subjectWise] = await Promise.all([
        persistSectionEntries(
          cbseData.toppers,
          cbseResultClassXService.createTopper.bind(cbseResultClassXService),
          cbseResultClassXService.updateTopper.bind(cbseResultClassXService)
        ),
        persistSectionEntries(
          cbseData.achievers,
          cbseResultClassXService.createAchiever.bind(cbseResultClassXService),
          cbseResultClassXService.updateAchiever.bind(cbseResultClassXService)
        ),
        persistSectionEntries(
          cbseData.ninetys,
          cbseResultClassXService.createNinety.bind(cbseResultClassXService),
          cbseResultClassXService.updateNinety.bind(cbseResultClassXService)
        ),
        persistSectionEntries(
          cbseData.subjectWises,
          cbseResultClassXService.createSubjectWise.bind(
            cbseResultClassXService
          ),
          cbseResultClassXService.updateSubjectWise.bind(
            cbseResultClassXService
          )
        ),
      ]);

      const updateResultFn =
        grade === "XII"
          ? cbseResultClassXService.updateCbseResultClassXII.bind(
              cbseResultClassXService
            )
          : cbseResultClassXService.updateCbseResultClassX.bind(
              cbseResultClassXService
            );

      await updateResultFn(cbse.$id, {
        heading: formData.heading,
        heading2: formData.heading2,
        heading3: formData.heading3,
        heading4: formData.heading4,
        topper,
        achiever,
        ninety,
        subjectWise,
      });

      toast.success("Result updated successfully", { position: "top-right" });
      startRouteProgress();
      router.push(listPath);
    } catch (error) {
      console.error("Failed to update CBSE result:", error);
      toast.error("Failed to update CBSE result", { position: "top-right" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (item, tag) => {
    setCbseData((prev) => ({
      ...prev,
      [tag]: prev[tag].filter((entry) => entry !== item),
    }));
  };

  return (
    <div className="space-y-6">
      <SchoolToppersModal
        toggle={modals.toppers}
        setToggle={toggleModal}
        schoolTopper={(entry) => appendEntry("toppers", entry)}
      />
      <SchoolAchieversModal
        toggle={modals.achievers}
        setToggle={toggleModal}
        schoolAchiever={(entry) => appendEntry("achievers", entry)}
      />
      <SchoolNinetyModal
        toggle={modals.ninetys}
        setToggle={toggleModal}
        ninety={(entry) => appendEntry("ninetys", entry)}
      />
      <SchoolSubjectWiseModal
        toggle={modals.subjectWises}
        setToggle={toggleModal}
        subject={(entry) => appendEntry("subjectWises", entry)}
      />

      {/* Result Metadata Fields */}
      <div className="rounded-[10px] bg-[#F7F4EC]/60 dark:bg-[#0B1C2B]/70 border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-4">
        <div>
          <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
            Result Overview &amp; Headings
          </h3>
          <p className="text-xs text-[#687887] dark:text-[#94A3B8]">
            Set the academic session and section headings displayed on the
            public Class {grade} results page.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label htmlFor="session" className={labelClass}>
              Academic Session
            </label>
            <input
              id="session"
              type="text"
              disabled={Boolean(cbse)}
              placeholder="e.g. 2024-25"
              {...register("session", {
                required: "Session is required",
              })}
              className={inputClass}
            />
            {errors.session && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                {errors.session.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <label htmlFor="heading" className={labelClass}>
              Main Heading
            </label>
            <input
              id="heading"
              type="text"
              placeholder={`e.g. Class ${grade} CBSE Result ${session}`}
              {...register("heading", {
                required: "Main heading is required",
              })}
              className={inputClass}
            />
            {errors.heading && (
              <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                {errors.heading.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="heading2" className={labelClass}>
              Heading 2
            </label>
            <input
              id="heading2"
              type="text"
              placeholder="Optional sub-heading"
              {...register("heading2")}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="heading3" className={labelClass}>
              Heading 3
            </label>
            <input
              id="heading3"
              type="text"
              placeholder="Optional sub-heading"
              {...register("heading3")}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="heading4" className={labelClass}>
              Heading 4
            </label>
            <input
              id="heading4"
              type="text"
              placeholder="Optional sub-heading"
              {...register("heading4")}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Category Entry Sections */}
      <div className="space-y-4">
        {SECTION_CONFIGS.map((section) => {
          const rows = cbseData[section.key] || [];
          return (
            <div
              key={section.key}
              className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#F7F4EC]/70 dark:bg-[#0B1C2B]/70 border-b border-[#E5E0D5] dark:border-[#1E354D] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
                      {section.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-[11px] font-semibold text-[#10243A] dark:text-[#C8A96B]">
                      {rows.length} {rows.length === 1 ? "Entry" : "Entries"}
                    </span>
                  </div>
                  <p className="text-xs text-[#687887] dark:text-[#94A3B8]">
                    {section.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleModal(section.key)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>{section.addLabel}</span>
                </button>
              </div>

              <div className="p-4">
                {rows.length > 0 ? (
                  <Table
                    tHead={section.tHead}
                    tData={rows}
                    tag={section.key}
                    handleDelete={handleDelete}
                  />
                ) : (
                  <p className="text-xs text-[#687887] dark:text-[#94A3B8] py-2 text-center">
                    {section.emptyText}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit / Cancel Footer */}
      <div className="pt-2 flex flex-wrap items-center gap-3">
        {cbse ? (
          <>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmit(onUpdate)}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? "Updating Result..." : "Update Result"}
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                startRouteProgress();
                router.push(listPath);
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white hover:border-[#C8A96B] font-nav text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit(onSubmit)}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? "Publishing Result..." : "Publish Result"}
          </button>
        )}
      </div>
    </div>
  );
};

export default CbseResultForm;
