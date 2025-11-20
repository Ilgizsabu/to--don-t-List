import type { FC, ChangeEvent, FormEvent } from 'react';
import { useState } from 'react';
import { useSubmit } from 'react-router-dom';

type TodoItem = {
  key: number;
  title: string;
  desc: string;
  image: string;
  done: boolean;
  createdAt: string;
};

type Props = {
  add: (item: TodoItem) => void;
};

const TodoAdd: FC<Props> = ({ add }) => {
  const submit = useSubmit();
  const [title, setTitle] = useState<string>(''); // input field
  const [desc, setDesc] = useState<string>(''); // description text
  const [image, setImage] = useState<string>('');

  const handleImageChange = (evt: ChangeEvent<HTMLInputElement>) => {
    const cFiles = evt.target.files;
    if (cFiles && cFiles.length > 0) {
      const fileReader = new FileReader();
      fileReader.onload = () => {
        if (typeof fileReader.result === 'string') setImage(fileReader.result);
      };
      fileReader.readAsDataURL(cFiles[0]);
    } else {
      setImage('');
    }
  };

  const handleFormSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    submit({ title, desc, image }, { action: '/add', method: 'post' });

    const newItem: TodoItem = {
      key: Date.now(),
      title,
      desc,
      image,
      done: false,
      createdAt: new Date().toISOString(),
    };

    add(newItem);
    evt.currentTarget.reset();
  };
  const handleFormReset = () => {
    setTitle('');
    setDesc('');
    setImage('');
  };
  return (
    <section>
      <h1>Create a new case</h1>
      <form onSubmit={handleFormSubmit} onReset={handleFormReset}>
        <div className='field'>
          <label className='label'>Headline</label>
          <div className='control'>
            <input className='input' value={title} onChange={e => setTitle(e.target.value)} />
          </div>
        </div>
        <div className='field'>
          <label className='label'>Description</label>
          <div className='control'>
            <textarea className='textarea' value={desc} onChange={e => setDesc(e.target.value)} />
          </div>
        </div>
        <div className='field'>
          <div className='file'>
            <label className='file-input'>
              <input className='file-input' type='file' accept='image/*'
              onChange={handleImageChange} />
              <span className='file-cta'>
                <span className='file-label'>Graphic illustration</span>
              </span>
            </label>
          </div>
        </div>
        <div className='field is-grouped is-grouped-right'>
          <div className='control'>
            <input type='reset' className='button is-warning is-light' value={'Reset'} />
          </div>
          <div className='control'>
            <input type='submit' className='button is-primary' value={'Create case'} />
          </div>
        </div>
      </form>
    </section>
  );
}

export { TodoAdd };