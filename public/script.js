// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

function addImageInput(){
    const container = document.getElementById('image-inputs');
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'form-control mb-2';
    input.name = 'course[images][]';
    container.insertBefore(input, container.lastElementChild);
}

let deleteBtn=document.getElementById("deleteBtn");
if(deleteBtn){
  deleteBtn.addEventListener("click",(event)=>{
      let response=confirm("Are you sure you want to delete the course?");
      if(!response){
          event.preventDefault();
      }
  });
}