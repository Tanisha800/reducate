import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <div className="relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-6 border-y bg-[radial-gradient(35%_80%_at_25%_0%,--theme(--color-foreground/.08),transparent)] px-4 py-8 pb-20 mb-20">
      <PlusIcon
        className="absolute top-[-12.5px] left-[-11.5px] z-10 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute top-[-12.5px] right-[-11.5px] z-10 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute bottom-[-12.5px] left-[-11.5px] z-10 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute right-[-11.5px] bottom-[-12.5px] z-10 size-6"
        strokeWidth={1}
      />

      <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l" />
      <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r" />

      <div className="-z-10 absolute top-0 left-1/2 h-full border-l border-dashed" />

      <div className="space-y-2">
        <h2 className="text-center font-bold text-2xl md:text-3xl">
          Begin Your Journey at JG University
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto">
          Explore industry-focused undergraduate, postgraduate, doctoral, and
          certificate programmes designed to prepare you for a successful future.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
        <Button variant="outline">
          Download Brochure
        </Button>

        <Button className="bg-indigo-600">
          Apply Now
          <ArrowRightIcon className="size-4 ml-1 " />
        </Button>
      </div>
    </div>
  );
}