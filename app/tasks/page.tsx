import Image from "next/image"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { AppSidebar } from "@/app/components/app-sidebar"
import { TasksHeader } from "./components/tasks-header"
import { columns } from "./components/columns"
import { DataTable } from "./components/data-table"
import { tasks } from "./data/tasks"

export const metadata = {
  title: "Data Library",
  description: "A task and data library management system.",
}

export default function TaskPage() {
  return (
    <>
      <div className="md:hidden">
        <Image
          src="/examples/dashboard-light.png"
          width={1280}
          height={843}
          alt="Data Library"
          className="block dark:hidden"
          priority
        />
        <Image
          src="/examples/dashboard-dark.png"
          width={1280}
          height={843}
          alt="Data Library"
          className="hidden dark:block"
          priority
        />
      </div>
      <SidebarProvider
        className="hidden md:flex"
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 64)",
            "--header-height": "calc(var(--spacing) * 12 + 1px)",
          } as React.CSSProperties
        }
      >
        <AppSidebar />
        <SidebarInset>
          <TasksHeader />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col">
              <div className="flex flex-col gap-8 px-4 py-6 lg:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Data Library</h2>
                    <p className="text-muted-foreground">
                      Here&apos;s a list of your tasks and data for this month!
                    </p>
                  </div>
                </div>
                <DataTable data={tasks} columns={columns} />
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  )
}
