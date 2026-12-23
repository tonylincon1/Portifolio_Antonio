// Only the brand icons the site uses, so the bundle stays small.
import {
  siPython, siPytorch, siTensorflow, siKeras, siScikitlearn, siHuggingface, siOpencv, siLangchain,
  siLanggraph, siCrewai, siR, siJavascript, siPostgresql, siGooglecloud, siDatabricks, siFastapi,
  siFlask, siJenkins, siGithubactions, siPandas, siNumpy, siStreamlit, siPlotly, siJupyter, siClaudecode,
} from 'simple-icons'

export type BrandIcon = { path: string; hex: string; title: string }

export const techIcons: Record<string, BrandIcon> = {
  Python: siPython, PyTorch: siPytorch, TensorFlow: siTensorflow, Keras: siKeras,
  'scikit-learn': siScikitlearn, 'Hugging Face': siHuggingface, OpenCV: siOpencv,
  LangChain: siLangchain, LangGraph: siLanggraph, CrewAI: siCrewai, R: siR, JavaScript: siJavascript,
  SQL: siPostgresql, 'Google Cloud': siGooglecloud, GCP: siGooglecloud, Databricks: siDatabricks,
  FastAPI: siFastapi, Flask: siFlask, Jenkins: siJenkins, 'GitHub Actions': siGithubactions,
  Pandas: siPandas, NumPy: siNumpy, Streamlit: siStreamlit, Plotly: siPlotly, Jupyter: siJupyter,
  'Claude Code': siClaudecode,
}
