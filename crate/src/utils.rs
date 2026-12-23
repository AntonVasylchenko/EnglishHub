use std::error::Error;
use web_sys::console;

pub fn map_error_to_string<T, U: Error>(result: Result<T, U>) -> Result<T, String> {
    match result {
        Result::Ok(value) => Result::Ok(value),
        Result::Err(error) => {
            let error_message = format!("{error:?}");
            console::error_1(&error_message.clone().into());
            Result::Err(error_message)
        }
    }
}
