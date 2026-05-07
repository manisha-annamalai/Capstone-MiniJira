export interface SignupBody {
  name: string,
  email: string,
  password: string,
}

export interface LoginBody {
  email: string,
  password: string,
}

export interface UpdateProfileBody {
  name?: string,
  email?: string,
}

export interface CreateTeamBody {
  teamname: string,
}

export interface addMemberBody {
  userIdToAdd: string,
}

export interface createTaskBody {
  title: string,
  description: string,
  teamId: string,
  assignedTo: string,
}

export interface updateTaskBody {
  status?: string,
  assignedTo?: string,
  teamId?: string,
}
