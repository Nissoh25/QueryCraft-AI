import { Settings, Database, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// We'll add a placeholder for the logo asset
// import queryCraftLogo from "@/assets/querycraft-logo.png";

interface ChatHeaderProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
  onDatabaseImport: () => void;
  onSettingsClick: () => void;
  onWelcomeClick: () => void;
  sidebarTrigger?: React.ReactNode;
}

export function ChatHeader({ selectedModel, onModelChange, onDatabaseImport, onSettingsClick, onWelcomeClick, sidebarTrigger }: ChatHeaderProps) {
  return (
    <div className="sticky top-0 z-50 bg-background backdrop-blur-lg border-b border-[#1e293b] shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3">
          {sidebarTrigger && (
            <div className="lg:hidden">
              {sidebarTrigger}
            </div>
          )}
          <div className="w-10 h-10 flex items-center justify-center bg-primary rounded-lg">
             {/* <img 
              src={queryCraftLogo.src} 
              alt="QueryCraft AI" 
              className="w-8 h-8 object-contain"
            /> */}
             <Database className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-semibold text-foreground cursor-pointer" onClick={onWelcomeClick}>
            QueryCraft
          </h1>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Bot className="w-4 h-4 text-[#94a3b8]" />
            <Select value={selectedModel} onValueChange={onModelChange}>
              <SelectTrigger className="w-32 h-9 text-sm">
                <SelectValue placeholder="Select a model" />
              </SelectTrigger>
              <SelectContent>
                <TooltipProvider>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="auto">Auto</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Auto</strong> — automatically selects the best model based on your database and query complexity.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="qwen27">Qwen 27B</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Qwen 27B Uncensored</strong> — SPARK local flagship. Best balance of speed and capability for NL-to-SQL.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="flagship">Spark Flagship</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Spark Flagship 27B</strong> — tuned for complex reasoning and database query generation.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="huihui">Huihui 27B</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Huihui 27B (64K)</strong> — extended context window for large schema analysis.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="heretic">Heretic 17B</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Qwen3 17B Heretic</strong> — fast, uncensored model for quick query generation.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="k26v11">K26 v11</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>K26 v11</strong> — reliable workhorse model for standard SQL generation tasks.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="a3b">Qwen3.6 A3B</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Qwen3.6 35B-A3B</strong> — MoE model, fast inference with strong reasoning.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="or-deepseek-r1">DeepSeek R1</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>DeepSeek R1</strong> — cloud reasoning model for complex multi-step query planning.
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SelectItem value="or-qwen3-coder">Qwen3 Coder</SelectItem>
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" className="max-w-xs text-sm">
                      <strong>Qwen3 Coder</strong> — specialized for code and database query generation.
                    </TooltipContent>
                  </Tooltip>

                </TooltipProvider>
              </SelectContent>
            </Select>
          </div>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-[#94a3b8]"
                  onClick={onDatabaseImport}
                >
                  <Database className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Import Database</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-[#94a3b8]"
                  onClick={onSettingsClick}
                >
                  <Settings className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Settings</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
}
