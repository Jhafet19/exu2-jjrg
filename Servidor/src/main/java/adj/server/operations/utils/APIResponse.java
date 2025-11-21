package adj.server.operations.utils;

public class APIResponse {
    private String text;

    private Object result;
    private boolean error;

    public APIResponse(String text, Object result, boolean error) {
        this.text = text;
        this.result = result;
        this.error = error;
    }

    public APIResponse(String text, Object result) {
        this.text = text;
        this.result = result;
    }

    public APIResponse(String text, boolean error) {
        this.text = text;
        this.error = error;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }



    public Object getResult() {
        return result;
    }

    public void setResult(Object result) {
        this.result = result;
    }
}
