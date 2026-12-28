import { useQuery} from '@tanstack/react-query'
import { SpinnerLoader } from "@/components/Spinner"
import { apiFetch } from '@/lib/apiFetch'
import { useSshub } from '@/components/SshubContext'
import { BookOpen, Layers, Inbox } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


const CourseSection = () => {
  const {isLoggedInSshub} = useSshub()
    const {data:courses,isLoading,error} = useQuery({
      queryKey:['currentSshubUser','courses'],
      queryFn: async () => {
          const response = await apiFetch('/courses/',{
          method:'POST'
      })
          return response?.courses
      },
      retry:false
  })

  if(isLoading) return <SpinnerLoader />
  //if(error) console.log(error.message || error)

  const totalCourses = courses?.length || 0;
  const totalUnits =
    courses?.reduce((sum, course) => sum + (Number(course.units) || 0), 0) || 0;


  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-col gap-3 border-b border-border/60 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-lg font-semibold">
            Registered Courses
          </CardTitle>
          <CardDescription>
            Courses synced from your student portal
          </CardDescription>
        </div>

        {/* Summary Pills */}
        {totalCourses > 0 && (
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1.5 px-2.5 py-1 text-xs">
              <BookOpen className="h-3.5 w-3.5" />
              {totalCourses} {totalCourses === 1 ? "Course" : "Courses"}
            </Badge>
            <Badge variant="outline" className="gap-1.5 px-2.5 py-1 text-xs">
              <Layers className="h-3.5 w-3.5" />
              {totalUnits} {totalUnits === 1 ? "Unit" : "Units"}
            </Badge>
          </div>
        )}
      </CardHeader>

      

      <CardContent className="pt-6">
        {isLoggedInSshub ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {courses?.map((course, i) => (
              <div
                key={course.code || i}
                className="flex flex-col justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-4 transition-colors hover:border-foreground/30 hover:bg-muted/40"
              >
                {/* Top Row: Course Code + Units Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-foreground px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide text-background">
                    {course.code}
                  </span>
                  <Badge variant="secondary" className="text-xs font-medium">
                    {course.units} {Number(course.units) === 1 ? "Unit" : "Units"}
                  </Badge>
                </div>

                {/* Bottom Row: Course Title */}
                <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
                  {course.title}
                </p>
              </div>
            ))}
          </div>
        ) : (<CardContent className="pt-6">
        { /* Clean Empty State */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-12 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                <Inbox className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                No courses found yet
              </h3>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                Connect your portal and run a scan from your dashboard to load your registered courses here.
              </p>
            </div>
        </CardContent>)
        }
      </CardContent>
    </Card>
  )
}

export default CourseSection