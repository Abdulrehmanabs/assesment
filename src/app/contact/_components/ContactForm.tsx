"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { email, z } from "zod";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import Select from "@/components/ui/select";
import Textarea from "@/components/ui/textarea";
import { ArrowRight } from "@/components/icons/arrow-right";

const schema = z.object({
  anrede: z.string(),
  name: z.string().min(1, "Name is required"),
  position: z.string().min(1, "Position is required"),
  unternehmen: z.string().min(1, "Unternehmen is required"),
  ihre_nachricht: z
    .string()
    .min(1, "Ihre Nachricht is required")
    .max(100, "Maximum 100 letter's allowed"),
  email: z.email("Please provide correct email address"),
  telefonnummer: z.string().min(1, "Telefonnummer is required"),
  terms: z.boolean(),
});

type SchemaType = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SchemaType>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: SchemaType) => {
    console.log("Submitted Data", data);
  };

  const textLength = watch("ihre_nachricht");

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-6">
        <span>Kontakt</span>
        <h1 className="text-[42px] font-light leading-12.5">Headline 1</h1>
      </div>
      <p className="text-[16px] font-normal text-primary">
        Haben Sie eine Frage oder ein Projekt im Sinn?
        <br />
        <br />
        Senden Sie uns eine Nachricht, und wir werden uns in Kürze bei Ihnen
        melden.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 pe-10 lg:pe-47">
          <Select
            id="anrede"
            label="Anrede"
            options={["Bitte wählen", "Andrew Tate"]}
            {...register("anrede")}
          />
          <Input
            id="name"
            label="Name"
            placeholder="Bitte Namen eingeben"
            {...register("name")}
            errorMessage={errors.name?.message}
          />
          <Input
            id="position"
            label="Position"
            placeholder="Bitte Position eingeben"
            {...register("position")}
            errorMessage={errors.position?.message}
          />
          <Textarea
            id="ihre_nachricht"
            label="Ihre Nachricht"
            placeholder="Bitte Ihre Nachricht eingeben"
            {...register("ihre_nachricht")}
            errorMessage={errors.ihre_nachricht?.message}
            textLength={textLength?.length}
          />
          <Input
            id="unternehmen"
            label="Unternehmen"
            placeholder="Bitte Unternehmen eingeben"
            {...register("unternehmen")}
            errorMessage={errors.unternehmen?.message}
          />
        </div>
        <div className="py-6 pe-10 lg:pe-47">
          <p className="text-[16px] font-normal text-secondary pb-2">
            Hinterlassen Sie Ihre Kontaktdaten – wir melden uns zeitnah bei
            Ihnen.
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            <Input
              id="email"
              label="E-Mail"
              type="email"
              placeholder="Bitte Position eingeben"
              {...register("email")}
              errorMessage={errors.email?.message}
            />
            <Input
              id="telefonnummer"
              label="Telefonnummer"
              placeholder="Bitte Position eingeben"
              {...register("telefonnummer")}
              errorMessage={errors.telefonnummer?.message}
            />
            <label htmlFor="terms" className="ps-4 pt-4 flex gap-2 items-start">
              <input
                type="checkbox"
                id="terms"
                className="mt-1"
                {...register("terms")}
              />
              <p className="text-secondary">
                Ich stimme zu, dass meine Angaben und Daten zur Beantwortung
                meiner Anfrage elektronisch erhoben und gespeichert werden.
              </p>
            </label>
          </div>
        </div>
        <div className="flex mt-6">
          <Button className="cursor-pointer" disabled={isSubmitting}>
            Anfrage senden
          </Button>
        </div>
      </form>
    </section>
  );
}
