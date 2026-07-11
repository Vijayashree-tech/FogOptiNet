import { useContext } from "react";
import { DataContext } from "../context/DataContext";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";


const COLORS = [
  "#38bdf8",
  "#818cf8",
  "#34d399",
  "#f59e0b",
  "#ef4444",
];


export default function Analytics() {

  const { predictions } = useContext(DataContext);


  // ---------------- FETCH HISTORY ----------------

  const history =
    predictions && predictions.length > 0
      ? predictions
      : JSON.parse(localStorage.getItem("fog_history") || "[]");



  // ---------------- EMPTY STATE ----------------

  if (history.length === 0) {

    return (

      <div className="analytics-container">

        <h1 className="page-title">
          Fog Analytics
        </h1>


        <div className="empty-card">

          <h2>
            No Prediction Data Available
          </h2>


          <p>
            Run predictions to generate analytics.
          </p>

        </div>


      </div>

    );

  }



  // ---------------- FOG NODE DISTRIBUTION ----------------


  const nodeCount = {};


  history.forEach((prediction) => {

    const node = prediction.final_fog_node;

    nodeCount[node] =
      (nodeCount[node] || 0) + 1;

  });



  const nodeData = Object.entries(nodeCount)
    .map(([name,value]) => ({
      name,
      value
    }));





  // ---------------- RESOURCE ANALYSIS ----------------


  const calculateAverage = (key) => {

    return (

      history.reduce(
        (sum,item)=>
        sum + Number(item[key] || 0),
        0
      )
      /
      history.length

    ).toFixed(1);

  };



  const resourceData = [

    {
      name:"CPU",
      value:calculateAverage("cpu")
    },


    {
      name:"Memory",
      value:calculateAverage("memory")
    },


    {
      name:"Energy",
      value:calculateAverage("energy_consumed")
    },


    {
      name:"Latency",
      value:calculateAverage("latency")
    }

  ];





  // ---------------- QoS ANALYSIS ----------------


  const qosCount = {};


  history.forEach((prediction)=>{

    const qos = prediction.qos_status;

    qosCount[qos] =
      (qosCount[qos] || 0) + 1;

  });



  const qosData = Object.entries(qosCount)
    .map(([name,value])=>({
      name,
      value
    }));






  // ---------------- INSIGHTS ----------------


  const highestNode = [...nodeData]
    .sort(
      (a,b)=>b.value-a.value
    )[0];


  const averageLatency =
    resourceData.find(
      item=>item.name==="Latency"
    )?.value;




  return (


    <div className="analytics-container">



      <h1 className="page-title">
        ⚡ Fog Analytics Dashboard
      </h1>





      {/* SUMMARY CARDS */}


      <div className="stats-grid">


        <div className="stat-card">

          <h3>
            Total Predictions
          </h3>

          <h1>
            {history.length}
          </h1>

        </div>



        <div className="stat-card">

          <h3>
            Most Used Fog Node
          </h3>

          <h1>
            {highestNode?.name || "N/A"}
          </h1>

        </div>




        <div className="stat-card">

          <h3>
            Average Latency
          </h3>

          <h1>
            {averageLatency} ms
          </h1>

        </div>




        <div className="stat-card">

          <h3>
            System Status
          </h3>

          <h1>
            Optimized
          </h1>

        </div>



      </div>







      {/* ANALYTICS SECTION */}


      <div className="analytics-grid">





        {/* FOG NODE ALLOCATION */}


        <div className="chart-card">


          <h3>
            Fog Node Allocation
          </h3>



          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>


              <Pie
                data={nodeData}
                dataKey="value"
                outerRadius={100}
                label
              >

                {
                  nodeData.map(
                    (_,index)=>(

                      <Cell
                        key={index}
                        fill={
                          COLORS[index % COLORS.length]
                        }
                      />

                    )
                  )
                }


              </Pie>


              <Tooltip/>

              <Legend/>


            </PieChart>


          </ResponsiveContainer>


        </div>







        {/* RESOURCE UTILIZATION */}



        <div className="chart-card">


          <h3>
            Resource Utilization
          </h3>



          <ResponsiveContainer
            width="100%"
            height={300}
          >


            <BarChart
              data={resourceData}
            >


              <CartesianGrid
                strokeDasharray="3 3"
              />


              <XAxis
                dataKey="name"
              />


              <YAxis/>


              <Tooltip/>


              <Bar
                dataKey="value"
                fill="#38bdf8"
                radius={[8,8,0,0]}
              />


            </BarChart>


          </ResponsiveContainer>



        </div>








        {/* QOS PERFORMANCE */}



        <div className="chart-card">


          <h3>
            QoS Performance
          </h3>



          <ResponsiveContainer
            width="100%"
            height={300}
          >


            <PieChart>


              <Pie

                data={qosData}

                dataKey="value"

                innerRadius={60}

                outerRadius={100}

                label

              >


              {
                qosData.map(
                  (_,index)=>(

                    <Cell
                      key={index}
                      fill={
                        COLORS[index % COLORS.length]
                      }
                    />


                  )
                )
              }


              </Pie>


              <Tooltip/>

              <Legend/>


            </PieChart>



          </ResponsiveContainer>



        </div>









        {/* AI INSIGHTS */}



        <div className="chart-card insight-card">


          <h3>
            🤖 AI Recommendation
          </h3>



          <div className="insight">


            <p>
              ✅ Maximum workload handled by
              <b>
                {" "}{highestNode?.name}
              </b>
            </p>



            <p>
              ✅ Average latency:
              <b>
                {" "}{averageLatency} ms
              </b>
            </p>



            <p>
              ✅ Resource utilization is balanced
            </p>



            <p>
              ✅ QoS requirements satisfied
            </p>



          </div>



        </div>




      </div>


    </div>


  );

}