import { Calendar, ChevronDown, ChevronUp, Home, Inbox, Plus, Projector, Search, Settings, User2 } from "lucide-react"

import React from 'react'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarSeparator, } from "./ui/sidebar"
import Link from "next/link"
import Image from "next/image"
import { DropdownMenu } from "@radix-ui/react-dropdown-menu"
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"

//menu items
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
]

function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
       <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem >
                <SidebarMenuButton asChild>
                 <Link href="/">
                   <Image
                      src="/logo.jpg"
                      alt="Logo"
                      width={30}
                      height={30} className="rounded-full"
                    />
                    <span className="font-bold">J-Mart</span>
                  </Link>
                </SidebarMenuButton>  
              </SidebarMenuItem>
            </SidebarMenu>
       </SidebarHeader>
       <SidebarSeparator/>
       <SidebarContent>
           <SidebarGroup>
              <SidebarGroupLabel>Application</SidebarGroupLabel>
               <SidebarGroupContent>
                 <SidebarMenu>
                  {items.map((item)=>(
                      <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton asChild>
                            <Link href={item.url}>
                              <item.icon />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                          {item.title ==="Inbox" && (
                           <SidebarMenuBadge>25</SidebarMenuBadge>
                          )}
                      </SidebarMenuItem>
                  ))}
                 </SidebarMenu>
                </SidebarGroupContent>    
           </SidebarGroup>
           <SidebarGroup>
               <SidebarGroupLabel>Projects</SidebarGroupLabel>
               <SidebarGroupAction>
                 <Plus/> <span className="sr-only">Add Project</span>
               </SidebarGroupAction>
               <SidebarGroupContent>
                 <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                       <Link href='/#'>
                         <Projector/>
                         See All Projects
                       </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                       <Link href='/#'>
                         <Plus/>
                         Add Projects
                       </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                 </SidebarMenu>
               </SidebarGroupContent>
           </SidebarGroup>
           <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger className="flex w-full items-center">
                  <span>Collapsible Group</span>
                  <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>

              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <Link href="/#">
                          <Projector />
                          <span>See All Projects</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild>
                        <Link href="/#">
                          <Plus />
                          <span>Add Projects</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
          {/* Nested   */}
           <SidebarGroup>
               <SidebarGroupLabel>Nested Items</SidebarGroupLabel>
               <SidebarGroupContent>
                 <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                       <Link href='/#'>
                         <Projector/>
                         See All Projects
                       </Link>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                         <SidebarMenuSubButton asChild>
                           <Link href="/#">
                           <Plus/>
                           Add Project
                           </Link>
                         </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                         <SidebarMenuSubButton asChild>
                           <Link href="/#">
                           <Plus/>
                           Add Category
                           </Link>
                         </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                 </SidebarMenu>
               </SidebarGroupContent>
           </SidebarGroup>
       </SidebarContent>
       <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
                 <DropdownMenu>
                   <DropdownMenuTrigger asChild>
                      <SidebarMenuButton>
                        <User2/> Jubaida <ChevronUp className="ml-auto"/> 
                      </SidebarMenuButton>         
                   </DropdownMenuTrigger>
                   <DropdownMenuContent align="end">
                      <DropdownMenuItem>Account</DropdownMenuItem>
                      <DropdownMenuItem>Setting</DropdownMenuItem>
                      <DropdownMenuItem>Sign Out</DropdownMenuItem>
                   </DropdownMenuContent>
                 </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
       </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar