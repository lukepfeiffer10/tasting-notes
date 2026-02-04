import { createFileRoute } from "@tanstack/react-router";
import { SensoryModelProvider } from "../../providers/SensoryModelProvider";
import TastingNotes from "./-TastingNotes";
import { useAppTitleDispatch } from "../../providers/AppTitleProvider";
import { fetchNote } from "./-loader";

export const Route = createFileRoute("/notes/$noteId")({
  loader: ({ params }) => fetchNote(params.noteId),
  component: Add,
});

function Add() {
  const dispatchTitle = useAppTitleDispatch();

  const setTitle = (title: string) =>
    dispatchTitle({ type: "set", value: title });

  const note = Route.useLoaderData();

  return (
    <SensoryModelProvider model={note}>
      <TastingNotes setTitle={setTitle} />
    </SensoryModelProvider>
  );
}
