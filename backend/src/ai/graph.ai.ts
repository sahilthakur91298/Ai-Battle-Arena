import { StateGraph, type GraphNode, StateSchema, START, END } from "@langchain/langgraph";
import z from 'zod'
import { mistralModel,cohereModel, geminiModel } from "./model.ai.js";

const state = new StateSchema({
    problem : z.string().default(""),
    solution_1 : z.string().default(""),
    solution_2 : z.string().default(""),
    judge : z.object({
        solution_1_score : z.number().default(0),
        solution_2_score : z.number().default(0),
        solution_1_reasoning : z.string().default(""),
        solution_2_reasoning : z.string().default("")
    })
})

const solutionNode : GraphNode<typeof state> = async(state)=>{
    const[mistralResponse,cohereResponse] = await Promise.all([
        mistralModel.invoke(state.problem),
        cohereModel.invoke(state.problem)
    ])
    return{
        solution_1 : mistralResponse.text,
        solution_2 : cohereResponse.text
    }
}

const judgeNode : GraphNode<typeof state> = async(state)=>{
    const {problem,solution_1,solution_2} = state

    const judgeModel = mistralModel.withStructuredOutput(z.object({
        solution_1_score : z.number().min(0).max(10),
        solution_2_score : z.number().min(0).max(10),
        solution_1_reasoning : z.string(),
        solution_2_reasoning : z.string()
    }))

    const judgeResponse = await judgeModel.invoke(`
        You are an expert judge evaluating the quality of solutions to a problem.
        
        Problem: ${problem}
        Solution 1: ${solution_1}
        Solution 2: ${solution_2}
        
        Please evaluate the two solutions and provide a score (0-10) and reasoning for each.
    `)

    const{
        solution_1_score,
        solution_2_score,
        solution_1_reasoning,
        solution_2_reasoning
    } = judgeResponse

    return {
        judge : {
            solution_1_score,
            solution_2_score,
            solution_1_reasoning,
            solution_2_reasoning
        }
    }
}

const graph = new StateGraph(state)
    .addNode("solution",solutionNode)
    .addNode("judge_node",judgeNode)
    .addEdge(START,"solution")
    .addEdge("solution","judge_node")
    .addEdge("judge_node",END)
    .compile()

    export default async function (problem : string){
        const result = await graph.invoke({
            problem : problem
        })
        return result
    }

