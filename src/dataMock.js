export const initialData = {
  columns: {
    backlog: [
      { id: "t1", name: "Login page – performance issues", description: "" },
      { id: "t2", name: "Sprint bugfix", description: "Fix all the bugs" }
    ],
    ready: [
      { id: "t3", name: "Shop page – performance issues", description: "" },
      { id: "t4", name: "Checkout bugfix", description: "" },
      { id: "t5", name: "Shop bug1", description: "" },
      { id: "t6", name: "Shop bug2", description: "" },
      { id: "t7", name: "Shop bug3", description: "" },
      { id: "t8", name: "Shop bug4", description: "" },
      { id: "t9", name: "Shop bug5", description: "" },
      { id: "t10", name: "Shop bug6", description: "" },
      { id: "t11", name: "Shop page – performance issues", description: "" }
    ],
    inProgress: [
      { id: "t12", name: "User page – performance issues", description: "" },
      { id: "t13", name: "Auth bugfix", description: "" }
    ],
    finished: [
      { id: "t14", name: "Main page – performance issues", description: paragraph() },
      { id: "t15", name: "Main page bugfix", description: "" }
    ]
  }
};

function paragraph() {
  return `Это был тёмный лес, издали казавшийся непроходимым…`;
}
